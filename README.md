<div align="center">

![Yeşil Gelecek Banner](assets/yesil_gelecek_banner.png)

# � Yesil Gelecek Platformu

### *Tarımın Geleceğini, Teknolojiyle Yeniden Tasarlıyoruz*

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.0+-47A248?logo=mongodb)](https://www.mongodb.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

</div>

---

> "Gelecek yeşil olacaksa, o geleceği birlikte büyütelim!"

**Yeşil Gelecek Platformu**, üniversite mezunlarını modern tarım teknolojileriyle buluşturan, sürdürülebilir bir gelecek için köprü kuran yeni nesil bir eğitim ve girişimcilik ekosistemidir.

---

## ✨ Neden Yeşil Gelecek?

| 🌱 **Canlı Ekosistem** | 🧠 **Yapay Zeka Destekli** | 📡 **IoT Entegrasyonu** |
| :--- | :--- | :--- |
| Genç yetenekler için modern tarım kariyeri. | **AgriVision-X4** ile anlık bitki hastalık tespiti. | Gerçek zamanlı sensör verileriyle akıllı sulama. |

## 🛠️ Vizyoner Teknoloji

Platformumuz, sadece bugünü değil geleceğin tarımını inşa etmek için en ileri teknolojileri kullanır:

*   **🤖 AI Diagnostik Servisi**: Görüntü işleme ile mahsul hastalıklarını saniyeler içinde tespit eder (`/api/ai/diagnose`).
*   **🌐 IoT Sensör Ağı**: Tarladan buluta canlı veri akışı simülasyonu (`/api/iot/sensors`).
*   **🐳 Bulut-Yerli (Cloud-Native)**: `%100 Docker` uyumluluğu ile her yerde çalışır.

## �️ Teknik Mimari

Proje, endüstri standardı **MVC (Model-View-Controller)** mimarisi ile **Node.js** üzerinde geliştirilmiştir.

```mermaid
graph TD
    A[Public Assets] --> B[Express Server]
    B --> C{Routes}
    C --> D[Controllers]
    D --> E[Mongoose Models]
    E --> F[(MongoDB Database)]
    D --> G[Views/Response]
```

### 📂 Proje Yapısı

```bash
/
├── 📁 src/               # Backend Core
│   ├── ⚙️ config/        # Konfigürasyon
│   ├── 🛡️ middleware/    # Güvenlik & Validasyon
│   ├── 📦 models/        # Veri Modelleri (User, Course...)
│   ├── 🛣️ routes/        # API Uç Noktaları
│   └── 🚀 index.js       # Sunucu Başlatıcı
├── 📁 public/            # Frontend Assets (HTML/CSS/JS)
└── 📄 .env               # Hassas Veriler
```

## 🚀 Hızlı Başlangıç

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Repoyu Klonlayın**
    ```bash
    git clone https://github.com/bahattinyunuscetin/YesilGelecek.git
    cd YesilGelecek
    ```

2.  **Bağımlılıkları Yükleyin**
    ```bash
    npm install
    ```

3.  **Çevresel Değişkenleri Ayarlayın**
    `.env` dosyasını oluşturun:
    ```env
    MONGODB_URI=mongodb://localhost:27017/yesilgelecek
    JWT_SECRET=gizli_anahtariniz
    PORT=5000
    ```

4.  **Başlatın**
    ```bash
    npm start
    ```

## 🤝 Katkıda Bulunma

Bu proje açık kaynaklıdır ve her türlü katkıya açıktır. Pull Request göndermekten çekinmeyin!

1.  Forklayın
2.  Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3.  Commit atın (`git commit -m 'Add some AmazingFeature'`)
4.  Pushlayın (`git push origin feature/AmazingFeature`)
5.  Pull Request açın

---

<div align="center">

**[Bahattin Yunus Çetin](https://github.com/bahattinyunuscetin)** tarafından ❤️ ile geliştirildi.

</div>

---

<!-- ARAT-DYNAMICS-BRAND -->
<div align="center">

<h3>� Yesil Gelecek Platformu — SİSTEM TASARIMI</h3>

<p>
  <i>Disiplinler arası sistem düşüncesi ve ileri teknoloji odağında geliştirilen proje.</i>
</p>

<p>
  <a href="https://github.com/ARAT-DYNAMICS">
    <img src="https://img.shields.io/badge/ARAT_DYNAMICS-ENGINEERING-0B1F3A?style=for-the-badge" alt="Arat Dynamics Engineering" />
  </a>
  <a href="https://github.com/bahattinyunus/YesilGelecek#readme">
    <img src="https://img.shields.io/badge/PROJECT%20FOCUS-S%C4%B0STEM%20TASARIMI-C8102E?style=for-the-badge" alt="PROJECT FOCUS: SİSTEM TASARIMI" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/OPEN_SOURCE-ARAT_DYNAMICS-1E293B?style=for-the-badge" alt="Open source by Arat Dynamics" />
  </a>
</p>

<p>
  <strong>Building What Comes Next</strong><br/>
  <sub>Tasarım &amp; Mühendislik: <a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a> &nbsp;·&nbsp; <a href="https://github.com/bahattinyunus"><strong>Bahattin Yunus ÇETİN</strong></a></sub>
</p>

<p>
  <sub><a href="https://github.com/bahattinyunus/YesilGelecek#readme">↑ Başa Dön</a></sub>
</p>

</div>
<!-- /ARAT-DYNAMICS-BRAND -->
