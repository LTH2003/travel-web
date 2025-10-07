export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  category: string;
  tags: string[];
  image: string;
  publishedAt: string;
  readTime: number;
  views: number;
  likes: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 Điểm Đến Không Thể Bỏ Qua Khi Du Lịch Việt Nam",
    slug: "10-diem-den-khong-the-bo-qua-khi-du-lich-viet-nam",
    excerpt: "Khám phá những điểm đến tuyệt vời nhất Việt Nam từ Bắc vào Nam, từ núi rừng hùng vĩ đến biển xanh cát trắng.",
    content: `
# 10 Điểm Đến Không Thể Bỏ Qua Khi Du Lịch Việt Nam

Việt Nam là một đất nước tuyệt đẹp với nhiều cảnh quan thiên nhiên hùng vĩ và văn hóa phong phú. Dưới đây là 10 điểm đến không thể bỏ qua khi bạn du lịch Việt Nam.

## 1. Vịnh Hạ Long - Kỳ quan thiên nhiên thế giới

Vịnh Hạ Long với hơn 1.600 hòn đảo lớn nhỏ tạo nên một cảnh quan kỳ vĩ, được UNESCO công nhận là di sản thiên nhiên thế giới.

## 2. Sapa - Thị trấn trong sương

Sapa nổi tiếng với những ruộng bậc thang tuyệt đẹp, khí hậu mát mẻ quanh năm và văn hóa đa dạng của các dân tộc thiểu số.

## 3. Hội An - Phố cổ đầy màu sắc

Hội An là một thành phố cổ được bảo tồn nguyên vẹn với kiến trúc độc đáo, ẩm thực phong phú và không khí yên bình.

## 4. Đà Lạt - Thành phố ngàn hoa

Đà Lạt với khí hậu mát mẻ, những đồi thông xanh mướt và vô số loài hoa đẹp là điểm đến lý tưởng cho những ai yêu thích thiên nhiên.

## 5. Phú Quốc - Đảo ngọc

Phú Quốc sở hữu những bãi biển đẹp nhất Việt Nam với nước biển trong xanh và cát trắng mịn màng.

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Nguyễn Minh Anh",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face"
    },
    category: "Điểm đến",
    tags: ["Việt Nam", "Du lịch", "Điểm đến", "Khám phá"],
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&h=400&fit=crop",
    publishedAt: "2024-01-15",
    readTime: 8,
    views: 1250,
    likes: 89
  },
  {
    id: "2",
    title: "Kinh Nghiệm Du Lịch Thái Lan Tự Túc Chi Tiết Nhất",
    slug: "kinh-nghiem-du-lich-thai-lan-tu-tuc-chi-tiet-nhat",
    excerpt: "Hướng dẫn chi tiết từ A-Z cho chuyến du lịch Thái Lan tự túc, từ visa, vé máy bay đến lưu trú và ăn uống.",
    content: `
# Kinh Nghiệm Du Lịch Thái Lan Tự Túc Chi Tiết Nhất

Thái Lan là một trong những điểm đến phổ biến nhất Đông Nam Á với chi phí hợp lý và nhiều trải nghiệm thú vị.

## Chuẩn bị trước khi đi

### Visa và giấy tờ
- Passport còn hạn ít nhất 6 tháng
- Visa miễn phí 30 ngày cho người Việt Nam
- Vé máy bay khứ hồi
- Chứng minh tài chính

### Vé máy bay
Nên đặt vé trước 2-3 tháng để có giá tốt nhất. Các hãng hàng không giá rẻ như VietJet, Thai Lion Air thường có khuyến mãi.

## Lưu trú

### Khách sạn
- Bangkok: $20-50/đêm
- Pattaya: $15-40/đêm  
- Phuket: $25-60/đêm

### Hostel
Giá từ $5-15/đêm, phù hợp cho backpacker.

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Trần Văn Hùng",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face"
    },
    category: "Kinh nghiệm",
    tags: ["Thái Lan", "Tự túc", "Kinh nghiệm", "Backpacker"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
    publishedAt: "2024-01-12",
    readTime: 12,
    views: 2100,
    likes: 156
  },
  {
    id: "3",
    title: "Top 5 Món Ăn Đường Phố Không Thể Bỏ Qua Ở Singapore",
    slug: "top-5-mon-an-duong-pho-khong-the-bo-qua-o-singapore",
    excerpt: "Khám phá ẩm thực đường phố Singapore với 5 món ăn ngon nhất mà bạn phải thử khi đến đảo quốc sư tử.",
    content: `
# Top 5 Món Ăn Đường Phố Không Thể Bỏ Qua Ở Singapore

Singapore nổi tiếng không chỉ với kiến trúc hiện đại mà còn với nền ẩm thực đa dạng và phong phú.

## 1. Hainanese Chicken Rice

Món cơm gà Hải Nam là biểu tượng của ẩm thực Singapore. Gà luộc mềm, cơm thơm béo nấu với nước dùng gà.

**Địa điểm nên thử:**
- Tian Tian Hainanese Chicken Rice (Maxwell Food Centre)
- Wee Nam Kee Chicken Rice

## 2. Laksa

Laksa là món bún cà ri đặc trưng với nước dùng đậm đà từ tôm, dừa và gia vị.

**Giá:** $3-6 SGD
**Địa điểm:** Katong Laksa, 328 Katong Laksa

## 3. Char Kway Teow

Món bánh phở xào với tôm, lạp xưởng, trứng và giá đỗ, có vị ngọt đậm đà.

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Lê Thị Mai",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face"
    },
    category: "Ẩm thực",
    tags: ["Singapore", "Ẩm thực", "Đường phố", "Food"],
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=400&fit=crop",
    publishedAt: "2024-01-10",
    readTime: 6,
    views: 890,
    likes: 67
  },
  {
    id: "4",
    title: "Cẩm Nang Du Lịch Nhật Bản Mùa Hoa Anh Đào",
    slug: "cam-nang-du-lich-nhat-ban-mua-hoa-anh-dao",
    excerpt: "Hướng dẫn chi tiết để có chuyến du lịch Nhật Bản mùa sakura hoàn hảo, từ thời điểm đi đến địa điểm ngắm hoa đẹp nhất.",
    content: `
# Cẩm Nang Du Lịch Nhật Bản Mùa Hoa Anh Đào

Mùa hoa anh đào (sakura) là thời điểm đẹp nhất trong năm để du lịch Nhật Bản.

## Thời điểm nở hoa

### Miền Nam (Kyushu, Shikoku)
- **Thời gian:** Cuối tháng 3 - đầu tháng 4
- **Điểm nổi bật:** Kumamoto, Kagoshima

### Kansai (Osaka, Kyoto, Nara)
- **Thời gian:** Đầu - giữa tháng 4
- **Điểm nổi bật:** Maruyama Park, Philosopher's Path

### Kanto (Tokyo, Yokohama)
- **Thời gian:** Cuối tháng 3 - đầu tháng 4
- **Điểm nổi bật:** Ueno Park, Shinjuku Gyoen

## Top địa điểm ngắm hoa anh đào

### Tokyo
1. **Ueno Park** - Nổi tiếng với hơn 1000 cây sakura
2. **Shinjuku Gyoen** - Vườn hoàng gia với nhiều loài hoa anh đào
3. **Chidorigafuchi** - Ngắm hoa từ thuyền kayak

### Kyoto  
1. **Maruyama Park** - Địa điểm hanami truyền thống
2. **Philosopher's Path** - Con đường triết học lãng mạn
3. **Arashiyama** - Kết hợp rừng tre và hoa anh đào

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Phạm Đức Minh",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
    },
    category: "Điểm đến",
    tags: ["Nhật Bản", "Sakura", "Hoa anh đào", "Tokyo", "Kyoto"],
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&h=400&fit=crop",
    publishedAt: "2024-01-08",
    readTime: 10,
    views: 1800,
    likes: 142
  },
  {
    id: "5",
    title: "Bí Quyết Chụp Ảnh Du Lịch Đẹp Như Travel Blogger",
    slug: "bi-quyet-chup-anh-du-lich-dep-nhu-travel-blogger",
    excerpt: "Chia sẻ những tips và tricks để có những bức ảnh du lịch ấn tượng, từ góc chụp đến cách tạo dáng và chỉnh sửa.",
    content: `
# Bí Quyết Chụp Ảnh Du Lịch Đẹp Như Travel Blogger

Những bức ảnh đẹp không chỉ lưu giữ kỷ niệm mà còn giúp bạn chia sẻ trải nghiệm du lịch một cách sinh động.

## Chuẩn bị thiết bị

### Camera/Điện thoại
- **DSLR/Mirrorless:** Canon EOS M50, Sony A6000
- **Smartphone:** iPhone 13 Pro, Samsung Galaxy S22
- **Action Camera:** GoPro Hero 10 cho hoạt động thể thao

### Phụ kiện cần thiết
- Tripod mini cho selfie và ảnh nhóm
- Lens góc rộng cho cảnh quan
- Power bank và thẻ nhớ dự phòng

## Kỹ thuật chụp ảnh

### Quy tắc 1/3
Chia khung hình thành 9 phần bằng nhau, đặt chủ thể tại các điểm giao nhau.

### Golden Hour
- **Sunrise:** 30 phút trước và sau khi mặt trời mọc
- **Sunset:** 30 phút trước và sau khi mặt trời lặn
- Ánh sáng mềm mại, tạo màu sắc ấm áp

### Composition Tips
1. **Leading Lines:** Sử dụng đường dẫn mắt
2. **Framing:** Tạo khung tự nhiên
3. **Symmetry:** Đối xứng tạo sự cân bằng

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Hoàng Thị Lan",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face"
    },
    category: "Tips & Tricks",
    tags: ["Photography", "Travel", "Tips", "Instagram"],
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop",
    publishedAt: "2024-01-05",
    readTime: 7,
    views: 1450,
    likes: 98
  },
  {
    id: "6",
    title: "Du Lịch Bụi Đông Nam Á: Lộ Trình 30 Ngày Hoàn Hảo",
    slug: "du-lich-bui-dong-nam-a-lo-trinh-30-ngay-hoan-hao",
    excerpt: "Lộ trình chi tiết cho chuyến du lịch bụi 30 ngày khám phá 6 nước Đông Nam Á với ngân sách tiết kiệm.",
    content: `
# Du Lịch Bụi Đông Nam Á: Lộ Trình 30 Ngày Hoàn Hảo

Đông Nam Á là điểm đến lý tưởng cho những ai yêu thích du lịch bụi với chi phí thấp và nhiều trải nghiệm thú vị.

## Lộ trình tổng quan (30 ngày)

### Tuần 1: Thái Lan (7 ngày)
- **Bangkok (2 ngày):** Khám phá chùa chiền, chợ nổi
- **Chiang Mai (3 ngày):** Văn hóa, đền chùa, trekking
- **Phuket (2 ngày):** Biển đảo, party

### Tuần 2: Malaysia - Singapore (7 ngày)  
- **Kuala Lumpur (3 ngày):** Petronas Towers, street food
- **Penang (2 ngày):** Georgetown UNESCO, ẩm thực
- **Singapore (2 ngày):** Gardens by the Bay, Marina Bay

### Tuần 3: Indonesia (7 ngày)
- **Jakarta (1 ngày):** Transit, khám phá sơ qua
- **Yogyakarta (3 ngày):** Borobudur, Prambanan
- **Bali (3 ngày):** Ubud, Kuta Beach

### Tuần 4: Vietnam - Cambodia (9 ngày)
- **Ho Chi Minh City (2 ngày):** Pho, Cu Chi Tunnels
- **Siem Reap (3 ngày):** Angkor Wat
- **Phnom Penh (2 ngày):** Royal Palace, Killing Fields
- **Hanoi (2 ngày):** Old Quarter, Ha Long Bay day trip

## Ngân sách dự kiến

### Tổng chi phí: $1,200-1,800
- **Vé máy bay:** $400-600
- **Lưu trú:** $300-500 (hostel/guesthouse)
- **Ăn uống:** $200-400
- **Di chuyển:** $150-250
- **Tham quan:** $150-250

*Bài viết còn tiếp...*
    `,
    author: {
      name: "Ngô Văn Đức",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face"
    },
    category: "Kinh nghiệm",
    tags: ["Backpacking", "Đông Nam Á", "Budget travel", "Lộ trình"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop",
    publishedAt: "2024-01-03",
    readTime: 15,
    views: 2800,
    likes: 201
  }
];

export const blogCategories = [
  "Tất cả",
  "Điểm đến",
  "Kinh nghiệm", 
  "Ẩm thực",
  "Tips & Tricks"
];

export const popularTags = [
  "Việt Nam",
  "Thái Lan", 
  "Singapore",
  "Nhật Bản",
  "Du lịch",
  "Ẩm thực",
  "Photography",
  "Backpacking",
  "Tips"
];