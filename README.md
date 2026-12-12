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

<a href="https://github.com/ARAT-DYNAMICS">
  <img src="https://img.shields.io/badge/ARAT_DYNAMICS-ENGINEERING%20%26%20OPEN%20SOURCE-0B1F3A?style=for-the-badge" alt="Arat Dynamics" />
</a>

<br/><br/>

<img src="https://img.shields.io/badge/PROJECT%20FOCUS-S%C4%B0STEM%20TASARIMI-163A5F?style=for-the-badge" alt="Project focus: SİSTEM TASARIMI" />
<img src="https://img.shields.io/badge/OPEN%20SOURCE-ARAT%20DYNAMICS-8B6F47?style=for-the-badge" alt="Open source by Arat Dynamics" />

<br/><br/>

<sub><strong>BUILDING WHAT COMES NEXT</strong></sub><br/>
<sub>Designed &amp; engineered by</sub><br/>
<a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a>
&nbsp;&middot;&nbsp;
<strong>Bahattin Yunus ÇETİN</strong>

</div>
<!-- /ARAT-DYNAMICS-BRAND -->
