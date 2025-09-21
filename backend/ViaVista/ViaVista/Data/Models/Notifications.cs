using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Notifications")]
    public class Notifications
    {
        [Key]
        public int NotificationID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public DateTime NotificationDate { get; set; }
        public bool Read { get; set; }
        public DateTime ReadTime { get; set; }
    }
}
