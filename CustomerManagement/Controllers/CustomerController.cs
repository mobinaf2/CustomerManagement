
using System;
using System.Linq;
using System.Web.Http;
using CustomerManagement.Data;
using CustomerManagement.Models;

namespace CustomerManagementApp.Controllers
{
    public class CustomerController : ApiController
    {
        private AppDbContext db = new AppDbContext();

        // GET: api/customer
        [HttpGet]
        public IHttpActionResult GetCustomers()
        {
            var customers = db.Customers.ToList();

            return Ok(customers);
        }

        // GET: api/customer/1
        [HttpGet]
        public IHttpActionResult GetCustomer(int id)
        {
            var customer = db.Customers.Find(id);

            if (customer == null)
                return NotFound();

            return Ok(customer);
        }


        [HttpPost]
        public IHttpActionResult CreateCustomer(Customer customer)
        {
            try
            {
                if (customer == null)
                    return BadRequest("اطلاعات مشتری ارسال نشده است.");

                if (!ModelState.IsValid)
                    return BadRequest(ModelState);
                customer.CreatedAt = DateTime.Now;

                db.Customers.Add(customer);

                db.SaveChanges();

                return Ok(customer);
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex.ToString());

                return InternalServerError(ex);
            }
        }


       
[HttpPut]
public IHttpActionResult UpdateCustomer(int id, Customer updatedCustomer)
{
    try
    {
        // بررسی ارسال اطلاعات
        if (updatedCustomer == null)
            return BadRequest("اطلاعات مشتری ارسال نشده است.");

        // بررسی اعتبار اطلاعات
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        // پیدا کردن مشتری با شناسه URL
        var customer = db.Customers.Find(id);

        // اگر مشتری وجود نداشت
        if (customer == null)
            return NotFound();

        // به‌روزرسانی اطلاعات
        customer.FullName = updatedCustomer.FullName;
        customer.Mobile = updatedCustomer.Mobile;
        customer.Address = updatedCustomer.Address;
        customer.IsActive = updatedCustomer.IsActive;

        // ذخیره تغییرات
        db.SaveChanges();

        return Ok(customer);
    }
    catch (Exception ex)
    {
        System.Diagnostics.Debug.WriteLine(ex.ToString());

        return InternalServerError();
    }
}


        [HttpDelete]
        public IHttpActionResult DeleteCustomer(int id)
        {
            var customer = db.Customers.Find(id);

            if (customer == null)
                return NotFound();

            db.Customers.Remove(customer);

            db.SaveChanges();

            return Ok("Customer deleted successfully.");
        }


    }
}
