using BhaktiHub.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace BhaktiHub.Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<MandirAdmin> MandirAdmins { get; set; }
    public DbSet<SuperAdmin> SuperAdmins { get; set; }
    public DbSet<Mandir> Mandirs { get; set; }
    public DbSet<MandirGallery> MandirGalleries { get; set; }
    public DbSet<Event> Events { get; set; }
    public DbSet<Donation> Donations { get; set; }
    public DbSet<DonationReceipt> DonationReceipts { get; set; }
    public DbSet<ShortVideo> ShortVideos { get; set; }
    public DbSet<VideoLike> VideoLikes { get; set; }
    public DbSet<VideoComment> VideoComments { get; set; }
    public DbSet<VideoReport> VideoReports { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User configuration
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId);
            entity.HasIndex(e => e.PhoneNumber).IsUnique();
            entity.HasIndex(e => e.Email).IsUnique();
            entity.Property(e => e.PhoneNumber).IsRequired().HasMaxLength(15);
            entity.Property(e => e.FullName).IsRequired().HasMaxLength(200);
        });

        // Mandir configuration
        modelBuilder.Entity<Mandir>(entity =>
        {
            entity.HasKey(e => e.MandirId);
            entity.HasIndex(e => e.Name);
            entity.HasIndex(e => e.City);
            entity.HasIndex(e => new { e.Latitude, e.Longitude });
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
        });

        // Event configuration
        modelBuilder.Entity<Event>(entity =>
        {
            entity.HasKey(e => e.EventId);
            entity.HasIndex(e => e.Title);
            entity.HasIndex(e => e.StartDateTime);
            entity.HasOne(e => e.Mandir)
                .WithMany(m => m.Events)
                .HasForeignKey(e => e.MandirId);
        });

        // ShortVideo configuration
        modelBuilder.Entity<ShortVideo>(entity =>
        {
            entity.HasKey(e => e.VideoId);
            entity.Property(e => e.Caption).HasMaxLength(300);
            entity.HasOne(e => e.User)
                .WithMany(u => u.Videos)
                .HasForeignKey(e => e.UserId);
            entity.HasOne(e => e.Mandir)
                .WithMany(m => m.Videos)
                .HasForeignKey(e => e.MandirId);
        });

        // VideoLike unique constraint
        modelBuilder.Entity<VideoLike>(entity =>
        {
            entity.HasKey(e => e.LikeId);
            entity.HasIndex(e => new { e.VideoId, e.UserId }).IsUnique();
        });

        // Donation configuration
        modelBuilder.Entity<Donation>(entity =>
        {
            entity.HasKey(e => e.DonationId);
            entity.HasIndex(e => e.TransactionId).IsUnique();
        });

        // DonationReceipt configuration
        modelBuilder.Entity<DonationReceipt>(entity =>
        {
            entity.HasKey(e => e.ReceiptId);
            entity.HasOne(e => e.Donation)
                .WithOne(d => d.Receipt)
                .HasForeignKey<DonationReceipt>(e => e.DonationId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // VideoComment configuration
        modelBuilder.Entity<VideoComment>(entity =>
        {
            entity.HasKey(e => e.CommentId);
            entity.Property(e => e.Comment).IsRequired().HasMaxLength(500);
            entity.HasOne(e => e.Video)
                .WithMany(v => v.Comments)
                .HasForeignKey(e => e.VideoId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasOne(e => e.User)
                .WithMany(u => u.VideoComments)
                .HasForeignKey(e => e.UserId);
        });

        // VideoReport configuration
        modelBuilder.Entity<VideoReport>(entity =>
        {
            entity.HasKey(e => e.ReportId);
            entity.HasIndex(e => new { e.VideoId, e.UserId });
            entity.HasOne(e => e.Video)
                .WithMany(v => v.Reports)
                .HasForeignKey(e => e.VideoId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasOne(e => e.User)
                .WithMany()
                .HasForeignKey(e => e.UserId);
        });

        // MandirAdmin configuration
        modelBuilder.Entity<MandirAdmin>(entity =>
        {
            entity.HasKey(e => e.AdminId);
            entity.HasIndex(e => new { e.UserId, e.MandirId });
            entity.HasOne(e => e.User)
                .WithMany(u => u.MandirAdmins)
                .HasForeignKey(e => e.UserId);
            entity.HasOne(e => e.Mandir)
                .WithMany(m => m.Admins)
                .HasForeignKey(e => e.MandirId);
        });

        // MandirGallery configuration
        modelBuilder.Entity<MandirGallery>(entity =>
        {
            entity.HasKey(e => e.GalleryId);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.HasOne(e => e.Mandir)
                .WithMany(m => m.Gallery)
                .HasForeignKey(e => e.MandirId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // SuperAdmin configuration
        modelBuilder.Entity<SuperAdmin>(entity =>
        {
            entity.HasKey(e => e.SuperAdminId);
            entity.HasOne(e => e.User)
                .WithOne(u => u.SuperAdmin)
                .HasForeignKey<SuperAdmin>(e => e.UserId);
        });

        // Configure JSON columns for PostgreSQL
        modelBuilder.Entity<Mandir>()
            .Property(e => e.SupportedLanguages)
            .HasConversion(
                v => string.Join(',', v),
                v => v.Split(',', StringSplitOptions.RemoveEmptyEntries)
                    .Select(l => Enum.Parse<BhaktiHub.Domain.Enums.Language>(l))
                    .ToList());

        modelBuilder.Entity<Event>()
            .Property(e => e.Languages)
            .HasConversion(
                v => string.Join(',', v),
                v => v.Split(',', StringSplitOptions.RemoveEmptyEntries)
                    .Select(l => Enum.Parse<BhaktiHub.Domain.Enums.Language>(l))
                    .ToList());

        modelBuilder.Entity<ShortVideo>()
            .Property(e => e.Hashtags)
            .HasConversion(
                v => string.Join(',', v),
                v => v.Split(',', StringSplitOptions.RemoveEmptyEntries).ToList());
    }
}

