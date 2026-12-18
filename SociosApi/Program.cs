using Microsoft.EntityFrameworkCore;

// montam o servidor web
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors();
builder.Services.AddDbContext<ClubeDb>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Clube")));

var app = builder.Build();
app.UseCors(p => p.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod());

app.MapGet("/api/socios", async (ClubeDb db) =>
    await db.Socios.OrderBy(s => s.Nome).ToListAsync());

app.MapGet("/api/socios/devedores", async (ClubeDb db) =>
    await db.Socios.Where(s => s.Debito > 0).OrderBy(s => s.Nome).ToListAsync());

app.MapPost("/api/socios", async (Socio novo, ClubeDb db) => {
    if (string.IsNullOrWhiteSpace(novo.Nome))
        return Results.BadRequest("Nome e obrigatorio.");

    db.Socios.Add(novo);
    await db.SaveChangesAsync();
    return Results.Created($"/api/socios/{novo.Id}", novo);
});

app.Run();

class Socio
{
    public int Id {get; set;}
    public string Nome {get; set;} = "";
    [Precision(10,2)]
    public decimal Debito {get; set;}
}

class ClubeDb : DbContext
{
    public ClubeDb(DbContextOptions<ClubeDb> options) : base(options) {}
    public DbSet<Socio> Socios => Set<Socio>();
}