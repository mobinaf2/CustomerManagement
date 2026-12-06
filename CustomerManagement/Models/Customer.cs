
using System;
using System.ComponentModel.DataAnnotations;


namespace CustomerManagement.Models
{
    public class Customer
    {
        public int CustomerId { get; set; }

        [Required(ErrorMessage = "نام مشتری الزامی است")]
        [StringLength(100)]
        public string FullName { get; set; }

        [Required(ErrorMessage = "شماره موبایل الزامی است")]
        [RegularExpression(@"^09\d{9}$",
            ErrorMessage = "شماره موبایل معتبر نیست")]
        public string Mobile { get; set; }

        [Required(ErrorMessage = "آدرس الزامی است")]
        public string Address { get; set; }

        public DateTime CreatedAt { get; set; }

        public bool IsActive { get; set; }
    }
}
