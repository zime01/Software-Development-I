import { MdCreditCard } from "react-icons/md";
import ReactInputMask from "react-input-mask";
import { Form } from "react-router-dom";
import visa from "../assets/visa.png";
import mastercard from "../assets/mastercard.png";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useSelector } from "react-redux";
import { differenceInDays } from "date-fns";

const stripePromise = loadStripe(
  "pk_test_51QZ8FxKH5av5GhJI2G02GXIaCml8epgY98WnYBZ8lH0s4HR4MwPLnO5wIEpe0z3lR12OPgOvzCtETkO3wH5xsrxo006dxV0Xvt"
);
export default function Payment() {
  const checkIn = useSelector((state) => state.dates.checkIn);
  console.log(checkIn);
  const checkOut = useSelector((state) => state.dates.checkOut);
  console.log(checkOut);

  const hotelRoom = useSelector((state) => state.hotelRoom.selectedRoom);
  console.log(hotelRoom);

  const userId = useSelector((state) => state.userID.selectedUserID);

  console.log(userId);

  const totalPrice =
    hotelRoom.pricePerNight * differenceInDays(checkOut, checkIn);
  console.log(totalPrice);

  const [isLoading, setIsLoading] = useState(false);

  const [cardError, setCardError] = useState("");

  const [paymentSucces, setPaymentSucces] = useState(false);

  //const [userId, setUserId] = useState(1);

  const stripe = useStripe();
  const elements = useElements();
  //console.log(expiration);

  function validatePaymentData(totalPrice, userId) {
    const errors = [];
    if (typeof totalPrice !== "number" || totalPrice <= 0) {
      errors.push("Total price must be a positive number");
    }

    if (typeof userId !== "number" || userId <= 0 || !userId) {
      errors.push("You must fill form on previous page");
    }

    return errors;
  }

  async function handlePayment(e) {
    e.preventDefault();
    setIsLoading(true);

    const errors = validatePaymentData(totalPrice, userId);
    if (errors.length > 0) {
      console.error("Validation errors", errors);
      alert(errors.join("\n"));
      return;
    }

    if (cardError) {
      alert("Please fix the card details " + cardError);
      setIsLoading(false);
      return;
    }
    try {
      if (!totalPrice) {
        alert("Total price is required");
        return;
      }

      console.log(totalPrice, userId);

      const response = await fetch(
        "http://localhost:5028/api/PaymentsCreatePaymentIntent/create-intent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            totalPrice,
            userId,
            paymentMethod: "card",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create payment intent");
      }

      const data = await response.json();
      const clientSecret = data.clientSecret;
      console.log(clientSecret);

      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        alert("Missing card element");
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        }
      );

      if (paymentIntent.status === "succeeded") {
        alert("Payment succesfull, thank you for your payment");

        setPaymentSucces(true);
      }
      if (error) {
        console.error("Payment error: ", error.message);
        alert("Payment failed: " + error.message);
      } else if (paymentIntent.status === "succeded") {
        console.log("Payment succeded:", paymentIntent);
        alert("Payment succesfull");
      }
    } catch (error) {
      console.error("Error processing payment: ", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-[#ecf3fa] h-[80vh]">
      <div className="max-w-[75rem]  my-0 mx-auto pt-3">
        <div className="flex items-center justify-center">
          <div className="w-[50%]  bg-white rounded-lg ">
            <Form>
              <div className="p-4">
                <div className="px-4 py-2 border-[3px] border-[#0464e3] w-[30%] rounded-lg mb-4">
                  <MdCreditCard className="text-[#0464e3] text-2xl" />
                  <p className="text-[#0464e3] text-xl font-bold">Card</p>
                </div>
                <div>
                  <p className="p-2">Card Details</p>
                  <div className=" gap-4 p-2 border rounded-lg">
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "16px",
                            color: "#32325d",
                            "::placeholder": {
                              color: "#aab7c4",
                            },
                          },
                          invalid: {
                            color: "#fa755a",
                          },
                        },
                      }}
                      onChange={(e) => {
                        if (e.error) {
                          setCardError(e.error.message);
                        } else {
                          setCardError("");
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="p-2 mt-8">
                  <p className="p-2">
                    You'll pay{" "}
                    <span className="text-xl font-bold">{totalPrice}$</span>
                  </p>
                </div>
              </div>
              <div className="flex justify-end mt-24 px-2 py-4 ">
                <button
                  disabled={!stripe || isLoading}
                  onClick={handlePayment}
                  className="py-3 px-8 rounded bg-[#0464e3] text-white text-xl font-bold"
                >
                  {isLoading ? "Processing" : "Pay now"}
                </button>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
