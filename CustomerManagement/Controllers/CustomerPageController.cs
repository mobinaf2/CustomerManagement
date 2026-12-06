
using System.Web.Mvc;

namespace CustomerManagementApp.Controllers
{
    public class CustomerPageController : Controller
    {
        public ActionResult Index()
        {
            return View("~/Views/Customer/Index.cshtml");
        }
    }
}
