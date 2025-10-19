export const genres = [
    { id: 'fiction', name: 'Tiểu thuyết', slug: "tieu-thuyet" },
    { id: 'science', name: 'Khoa học', slug: "khoa-hoc" },
    { id: 'history', name: 'Lịch sử', slug: "lich-su" },
    { id: 'children', name: 'Thiếu nhi', slug: "thieu-nhi" },
    { id: 'skills', name: 'Kỹ năng sống', slug: "ky-nag-song" },
    { id: 'literature', name: 'Văn học Việt Nam', slug: "van-hoc-viet-nam" },
    { id: 'fantasy', name: 'Giả tưởng', slug: "gia-tuong" },
    { id: 'psychology', name: 'Tâm lý', slug: "tam-ly" }
];

export const books = [
    {
        id: "B001",
        title: "Dế Mèn Phiêu Lưu Ký",
        author: "Tô Hoài",
        genre: "fiction",
        genreSlug: "tieu-thuyet",
        publishedYear: 1941,
        description: "Hành trình phiêu lưu và trưởng thành của chú Dế Mèn gan dạ.",
        coverUrl: "https://th.bing.com/th/id/R.0c8ed91209f6ac4876ebabbc262f126b?rik=Zpvv8EwAi0856w&pid=ImgRaw&r=0",
        total: 10,
        remaining: 4,
        rating: 4.5
    },
    {
        id: "B002",
        title: "Chí Phèo",
        author: "Nam Cao",
        genre: "literature",
        genreSlug: "van-hoc-viet-nam",
        publishedYear: 1941,
        description: "Phản ánh hiện thực tàn khốc và bi kịch số phận người nông dân.",
        coverUrl: "https://th.bing.com/th/id/OIP.XVFYVwwyK7zNMf4Bf-p6SQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 8,
        remaining: 0,
        rating: 4.8
    },
    {
        id: "B003",
        title: "Harry Potter và Hòn Đá Phù Thủy",
        author: "J.K. Rowling",
        genre: "fantasy",
        genreSlug: "gia-tuong",
        publishedYear: 1997,
        description: "Khám phá thế giới phép thuật trong tập đầu của loạt Harry Potter.",
        coverUrl: "https://tse2.mm.bing.net/th/id/OIP.OpAw-u8oYJMJLEzBcyQD6gHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 15,
        remaining: 3,
        rating: 5.0
    },
    {
        id: "B004",
        title: "Đắc Nhân Tâm",
        author: "Dale Carnegie",
        genre: "skills",
        genreSlug: "ky-nang-song",
        publishedYear: 1936,
        description: "Cuốn sách huyền thoại về nghệ thuật ứng xử và giao tiếp.",
        coverUrl: "https://tse2.mm.bing.net/th/id/OIP.V3bwVBw6MAfs42I3lSurgwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 20,
        remaining: 12,
        rating: 4.9
    },
    {
        id: "B005",
        title: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
        author: "Rosie Nguyễn",
        genre: "psychology",
        genreSlug: "tam-ly",
        publishedYear: 2016,
        description: "Lời khuyên chân thành và truyền cảm hứng dành cho người trẻ.",
        coverUrl: "https://th.bing.com/th/id/OIP.cG5ArqXhXpPtrtDIEV4pRAHaFj?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 12,
        remaining: 0,
        rating: 4.3
    },
    {
        id: "B006",
        title: "Sapiens: Lược Sử Loài Người",
        author: "Yuval Noah Harari",
        genre: "science",
        genreSlug: "khoa-hoc",
        publishedYear: 2011,
        description: "Một cái nhìn toàn cảnh về lịch sử tiến hóa và sự phát triển của nhân loại.",
        coverUrl: "https://tse4.mm.bing.net/th/id/OIP.XMXEkVxYR6WsbU01mG3TkAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 10,
        remaining: 5,
        rating: 4.7
    },
    {
        id: "B007",
        title: "Lịch Sử Việt Nam",
        author: "Nhiều tác giả",
        genre: "history",
        genreSlug: "lich-su",
        publishedYear: 2015,
        description: "Tổng hợp các sự kiện và giai đoạn lịch sử tiêu biểu của dân tộc Việt.",
        coverUrl: "https://tse4.mm.bing.net/th/id/OIP.N__X_XjUoI1_8tNsHfYwaQHaKf?rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 6,
        remaining: 6,
        rating: 4.2
    },
    {
        id: "B008",
        title: "Totto-Chan: Cô bé bên cửa sổ",
        author: "Tetsuko Kuroyanagi",
        genre: "children",
        genreSlug: "thieu-nhi",
        publishedYear: 1981,
        description: "Câu chuyện cảm động về một cô bé đặc biệt và một ngôi trường đặc biệt.",
        coverUrl: "https://metiz.vn/media/poster_film/totto-chan_-_teaser_poster_kt_facebook_-_dkkc_31.05.2024.jpg",
        total: 7,
        remaining: 2,
        rating: 4.6
    },
    {
        id: "B009",
        title: "1984",
        author: "George Orwell",
        genre: "fiction",
        genreSlug: "tieu-thuyet",
        publishedYear: 1949,
        description: "Một tiểu thuyết phản địa đàng dự đoán xã hội bị kiểm soát toàn diện.",
        coverUrl: "https://tse4.mm.bing.net/th/id/OIP.u7Z7F-2FigPVpEdXLPDvpgHaMi?rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 10,
        remaining: 1,
        rating: 4.8
    },
    {
        id: "B010",
        title: "Nhà Giả Kim",
        author: "Paulo Coelho",
        genre: "fiction",
        genreSlug: "tieu-thuyet",
        publishedYear: 1988,
        description: "Hành trình khám phá bản thân và giấc mơ của một chàng trai chăn cừu.",
        coverUrl: "https://tse4.mm.bing.net/th/id/OIP.6HTlzM1P0dlixOS5BgrdwgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        total: 9,
        remaining: 0,
        rating: 4.4
    }
];

