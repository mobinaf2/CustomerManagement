
using System.Web.Http;

namespace CustomerManagement
{
    public static class WebApiConfig
    {
        //تنظیمات مربوط به Web API رو دریافت می‌کنه
        public static void Register(HttpConfiguration config)
        {
            //می‌تونیم مسیر API رو مستقیماً بالای متد کنترلر مشخص کنیم.
            config.MapHttpAttributeRoutes();
            //مسیر عمومی برای API
            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );
        }
    }
}
