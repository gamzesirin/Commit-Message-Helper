# Commit Mesaj Yardımcısı

Conventional Commits standartlarına uygun commit mesajları oluşturmanıza yardımcı olan modern bir web uygulaması.

## Özellikler

- 🎨 Modern ve minimalist tasarım
- 🌓 Koyu/açık tema desteği
- ⚡ Hızlı ve kullanıcı dostu arayüz
- 📝 Conventional Commits rehberi
- 🔍 Anlık commit mesajı önizleme
- 🎯 Doğru commit türü seçimi için yönlendirme
- 💥 Breaking change desteği (`!` işareti ve `BREAKING CHANGE:` alt bilgisi)
- 📋 Mesajı ya da hazır `git commit` komutunu kopyalama
- 📏 Başlık satırı için 50/72 karakter sayacı
- 🌍 Türkçe ve İngilizce arayüz

## Teknolojiler

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [next-intl](https://next-intl.dev/)
- [Vitest](https://vitest.dev/)

## Başlangıç

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# Repoyu klonlayın
git clone https://github.com/gamzesirin/commit-message-helper.git

# Proje dizinine gidin
cd commit-message-helper

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açarak uygulamayı görüntüleyebilirsiniz.

## Kullanım

1. Ana sayfada "Commit'ini yaz" butonuna tıklayın
2. "Kılavuz" sekmesinden Conventional Commits hakkında bilgi alın
3. "Commit Oluştur" sekmesinde:
   - Commit türünü seçin
   - İsterseniz kapsamı (scope) belirtin
   - Açıklama yazın
   - Detaylı açıklama ekleyin (opsiyonel)
   - Geriye dönük uyumu bozan değişikliklerde "Breaking change" kutusunu işaretleyin
   - Mesajı ya da `git commit` komutunu kopyalayın

Sağ üstteki düğmelerle dili (TR/EN) ve temayı değiştirebilirsiniz. Çeviriler `messages/` klasöründedir.

## Testler

```bash
npm test
```

## Katkıda Bulunma

1. Bu repoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik: Açıklama'`)
4. Branch'inizi push edin (`git push origin feature/yeniOzellik`)
5. Pull Request oluşturun

