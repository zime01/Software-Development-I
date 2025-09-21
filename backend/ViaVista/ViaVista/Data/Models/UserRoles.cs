using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("UserRoles")]
    public class UserRoles
    {
        [Key]
        public int UserID { get; set; }
        [ForeignKey(nameof(Role))]
        public int RoleID { get; set; }
        public virtual Roles Role { get; set; }
    }
}
