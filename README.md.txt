# Customer Management System

A web-based Customer Management System developed using ASP.NET MVC and SQL Server.

## Overview

This project provides a simple interface for managing customer information, including creating, viewing, updating, and deleting customer records.

## Technologies Used

- C#
- ASP.NET MVC
- ASP.NET Web API
- SQL Server
- Entity Framework
- HTML5
- CSS3
- JavaScript
- Bootstrap

## Features

- Display customer records
- Add new customers
- Edit customer information
- Delete customers
- Search customers
- Pagination
- Database connectivity using SQL Server

## Project Structure

- **Models:** Customer data model and validation
- **Controllers:** Application logic and API endpoints
- **Views:** User interface
- **Data:** Database context
- **Scripts:** JavaScript functionality
- **Content:** CSS stylesheets

## Database Configuration

This project uses SQL Server.

To run the application:

1. Create or restore the `CustomerManagementDB` database in SQL Server.
2. Open the `Web.config` file.
3. Update the connection string with your SQL Server instance name.

Example:

```xml
<connectionStrings>
    <add name="CustomerConnection"
         connectionString="Data Source=YOUR_SERVER_NAME;Initial Catalog=CustomerManagementDB;Integrated Security=True;"
         providerName="System.Data.SqlClient" />
</connectionStrings>
```

Replace `YOUR_SERVER_NAME` with your SQL Server instance name.

**Note:** The database backup is provided separately and is not included in this repository.

## How to Run

1. Clone or download this repository.
2. Open `CustomerManagement.sln` in Visual Studio.
3. Restore NuGet packages if needed.
4. Configure the database connection string.
5. Restore the database backup in SQL Server.
6. Build and run the project.

## Author


## Screenshots

### Customer List
![Customer List](Screenshots/customerlist.png)

### Add Customer
![Add Customer](Screenshots/customer-managment.png)

### Edit Customer
![Edit Customer](Screenshots/edit-customer.png)

### searchCustomer
!search Customer](Screenshots/search-customer.png)

Developed as a practical web application project using C# and ASP.NET MVC.