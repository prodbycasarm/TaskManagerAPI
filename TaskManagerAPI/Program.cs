using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using TaskManagerAPI.Data;
using Microsoft.Extensions.FileProviders;
using System.IO;



var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("TaskDb"));
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();

// Enable CORS
app.UseCors("AllowAll");

app.UseStaticFiles(); // serve wwwroot by default

// Serve the "Frontend" folder as static files under "/Frontend" path
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(
        Path.Combine(builder.Environment.ContentRootPath, "Frontend")),
    RequestPath = "/Frontend"
});


app.MapControllers();
app.Run();
