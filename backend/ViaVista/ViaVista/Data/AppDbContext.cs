using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using System.Text.Json;
using ViaVista.Data.Models;

namespace ViaVista.Data
{
    public class AppDbContext : DbContext
    {
        public DbSet<Administrators> Administrators { get; set; }
        public DbSet<Airports> Airports { get; set; }
        public DbSet<Cities> Cities { get; set; }
        public DbSet<Countries> Countries { get; set; }
        public DbSet<FlightReservations> FlightReservations { get; set; }
        public DbSet<Flights> Flights { get; set; }
        public DbSet<HotelReservations> HotelReservations { get; set; }
        public DbSet<HotelRooms> HotelRooms { get; set; }
        public DbSet<Hotels> Hotels { get; set; }
        public DbSet<Invoice> Invoices { get; set; }
        public DbSet<Notifications> Notifications { get; set; }
        public DbSet<Payments> Payments { get; set; }
        public DbSet<Reviews> Reviews { get; set; }
        public DbSet<Roles> Roles { get; set; }
        public DbSet<Transactions> Transactions { get; set; }
        public DbSet<UserRoles> UserRoles { get; set; }
        public DbSet<Users> Users { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Hotels>(entity =>
            {
                entity.Property(h => h.Images)
                .HasConversion(v => JsonSerializer.Serialize(v, (JsonSerializerOptions)null),
                v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions)null))
                .HasColumnType("nvarchar(max)")
                .Metadata.SetValueComparer(new ValueComparer<List<string>>(
                        (c1, c2) => c1.SequenceEqual(c2),  // Upoređivanje elemenata u listi
                        c => c.Aggregate(0, (a, v) => a ^ v.GetHashCode()), // Generisanje hash-a
                        c => c.ToList()));


            });
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseLazyLoadingProxies().UseSqlServer("Server=localhost;Database=ViaVistaDB;Trusted_Connection=True;User ID=Hazim;MultipleActiveResultSets=true;TrustServerCertificate=true");
        }
    }
}
