
using System;
using System.Linq;
using System.Web.Mvc;
using CustomerManagement.Data;

namespace CustomerManagement.Controllers
{
    public class DatabaseTestController : Controller
    {
        public ActionResult TestConnection()
        {
            try
            {
                using (var db = new AppDbContext())
                {
                    // باز کردن اتصال به دیتابیس
                    db.Database.Connection.Open();

                    // بررسی تعداد مشتریان موجود
                    int count = db.Customers.Count();

                    // بستن اتصال
                    db.Database.Connection.Close();

                    return Content(
                        "Database connection successful! " +
                        "Number of customers: " + count
                    );
                }
            }
            catch (Exception ex)
            {
                return Content(
                    "Database connection failed: " + ex.Message
                );
            }
        }
    }
}
