import { collection, config, fields, singleton } from "@keystatic/core";

const isGitHubMode = process.env.NEXT_PUBLIC_KEYSTATIC_MODE === "github";

export default config({
  storage: isGitHubMode
    ? {
        kind: "github",
        repo: {
          owner: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER || "dpd-pks-sukabumi",
          name: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO || "web-dpd-pks-kota-sukabumi",
        },
      }
    : {
        kind: "local",
      },
  ui: {
    brand: {
      name: "CMS DPD PKS Kota Sukabumi",
    },
  },
  singletons: {
    settings: singleton({
      label: "Pengaturan & Profil DPD",
      path: "content/settings/site",
      format: { data: "json" },
      schema: {
        organizationName: fields.text({ label: "Nama Organisasi" }),
        tagline: fields.text({ label: "Tagline" }),
        description: fields.text({ label: "Deskripsi Singkat", multiline: true }),
        address: fields.text({ label: "Alamat Sekretariat", multiline: true }),
        phone: fields.text({ label: "Telepon" }),
        whatsapp: fields.text({ label: "Nomor WhatsApp Humas (628...)" }),
        email: fields.text({ label: "Email Resmi" }),
        serviceHours: fields.text({ label: "Jam Layanan Sekretariat" }),
        mapEmbedUrl: fields.text({ label: "URL Embed Google Maps (Opsional)" }),
        vision: fields.text({ label: "Visi DPD", multiline: true }),
        missions: fields.array(fields.text({ label: "Poin Misi" }), {
          label: "Misi DPD",
          itemLabel: (props) => props.value || "Misi",
        }),
        officers: fields.array(
          fields.object({
            role: fields.text({ label: "Jabatan" }),
            name: fields.text({ label: "Nama Pengurus" }),
          }),
          {
            label: "Pengurus Harian DPD",
            itemLabel: (props) =>
              `${props.fields.role.value || "Jabatan"} — ${props.fields.name.value || "Nama"}`,
          }
        ),
        socials: fields.object({
          instagram: fields.text({ label: "Instagram URL" }),
          facebook: fields.text({ label: "Facebook URL" }),
          youtube: fields.text({ label: "YouTube URL" }),
          x: fields.text({ label: "X (Twitter) URL" }),
          tiktok: fields.text({ label: "TikTok URL" }),
        }),
        centralLinks: fields.object({
          mainPortal: fields.text({ label: "Portal Pusat (pks.id)" }),
          registerMember: fields.text({ label: "Daftar Anggota (daftar.pks.id)" }),
          joinVolunteer: fields.text({ label: "Gabung Relawan (join.pks.id)" }),
          centralFraksi: fields.text({ label: "Fraksi Pusat (fraksi.pks.id)" }),
          downloads: fields.text({ label: "Unduh Atribut Pusat" }),
        }),
      },
    }),
  },
  collections: {
    berita: collection({
      label: "Berita & Artikel",
      slugField: "title",
      path: "content/berita/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Judul Berita" } }),
        publishedAt: fields.date({ label: "Tanggal Terbit", validation: { isRequired: true } }),
        category: fields.select({
          label: "Kategori",
          options: [
            { label: "Berita Daerah", value: "Berita Daerah" },
            { label: "Pelayanan Masyarakat", value: "Pelayanan Masyarakat" },
            { label: "Fraksi DPRD", value: "Fraksi DPRD" },
            { label: "Kepemudaan & Perempuan", value: "Kepemudaan & Perempuan" },
            { label: "Opini", value: "Opini" },
          ],
          defaultValue: "Berita Daerah",
        }),
        excerpt: fields.text({
          label: "Ringkasan Singkat",
          multiline: true,
          validation: { isRequired: true, length: { min: 10 } },
        }),
        coverImage: fields.text({
          label: "Path Gambar Sampul (misal /images/uploads/foto.jpg)",
          defaultValue: "/images/cover-pelayanan.svg",
          validation: { isRequired: true },
        }),
        author: fields.text({
          label: "Penulis",
          defaultValue: "Humas DPD PKS Kota Sukabumi",
        }),
        dpcKecamatan: fields.text({ label: "DPC / Kecamatan Terkait (Opsional)" }),
        featured: fields.checkbox({ label: "Tampilkan sebagai Berita Utama", defaultValue: false }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tag",
          itemLabel: (props) => props.value || "Tag",
        }),
        content: fields.mdx({
          label: "Isi Berita",
          extension: "mdx",
        }),
      },
    }),
    agenda: collection({
      label: "Agenda Kegiatan",
      slugField: "title",
      path: "content/agenda/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({ name: { label: "Nama Agenda" } }),
        eventDate: fields.date({ label: "Tanggal Acara", validation: { isRequired: true } }),
        startTime: fields.text({
          label: "Jam Mulai (misal 08:30 WIB)",
          validation: { isRequired: true },
        }),
        endTime: fields.text({ label: "Jam Selesai (Opsional)" }),
        location: fields.text({
          label: "Lokasi di Kota Sukabumi",
          validation: { isRequired: true },
        }),
        organizer: fields.text({
          label: "Penyelenggara (DPD / DPC)",
          validation: { isRequired: true },
        }),
        isPublic: fields.checkbox({ label: "Terbuka untuk Masyarakat Umum", defaultValue: true }),
        summary: fields.text({
          label: "Keterangan Kegiatan",
          multiline: true,
          validation: { isRequired: true },
        }),
        registrationLink: fields.text({ label: "Link Pendaftaran (Opsional)" }),
      },
    }),
    fraksi: collection({
      label: "Fraksi DPRD Kota Sukabumi",
      slugField: "name",
      path: "content/fraksi/*",
      format: { data: "json" },
      schema: {
        name: fields.slug({ name: { label: "Nama Anggota Dewan" } }),
        photo: fields.text({
          label: "Path Foto",
          defaultValue: "/images/dewan-placeholder.svg",
        }),
        dapil: fields.text({
          label: "Daerah Pemilihan (Dapil)",
          validation: { isRequired: true },
        }),
        commission: fields.text({
          label: "Komisi DPRD",
          validation: { isRequired: true },
        }),
        roleInFraksi: fields.text({
          label: "Jabatan di Fraksi",
          validation: { isRequired: true },
        }),
        period: fields.text({ label: "Periode Jabatan", defaultValue: "2024–2029" }),
        bio: fields.text({
          label: "Profil Singkat",
          multiline: true,
          validation: { isRequired: true, length: { min: 10 } },
        }),
        focusIssues: fields.array(fields.text({ label: "Fokus Advokasi" }), {
          label: "Isu & Fokus Advokasi",
          itemLabel: (props) => props.value || "Isu",
        }),
      },
    }),
    dpc: collection({
      label: "Direktori DPC Kecamatan",
      slugField: "kecamatan",
      path: "content/dpc/*",
      format: { data: "json" },
      schema: {
        kecamatan: fields.slug({
          name: { label: "Nama Kecamatan (Cikole, Citamiang, dll.)" },
        }),
        chairperson: fields.text({
          label: "Ketua DPC",
          validation: { isRequired: true },
        }),
        address: fields.text({
          label: "Alamat Sekretariat DPC",
          multiline: true,
          validation: { isRequired: true },
        }),
        whatsapp: fields.text({
          label: "WhatsApp Layanan DPC",
          validation: { isRequired: true },
        }),
        scheduleInfo: fields.text({ label: "Jadwal Pelayanan (Opsional)" }),
      },
    }),
    publikasi: collection({
      label: "Publikasi & Info Publik",
      slugField: "title",
      path: "content/publikasi/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({ name: { label: "Judul Dokumen / Rilis" } }),
        type: fields.select({
          label: "Jenis Publikasi",
          options: [
            { label: "Rilis Pers", value: "Rilis Pers" },
            { label: "Buletin", value: "Buletin" },
            { label: "Dokumen Publik", value: "Dokumen Publik" },
          ],
          defaultValue: "Rilis Pers",
        }),
        publishedAt: fields.date({ label: "Tanggal Rilis", validation: { isRequired: true } }),
        summary: fields.text({
          label: "Ringkasan",
          multiline: true,
          validation: { isRequired: true, length: { min: 10 } },
        }),
        fileUrl: fields.text({
          label: "Tautan Dokumen / PDF",
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
