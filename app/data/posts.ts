export type PostSection = {
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  displayDate: string;
  isoDate: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  lede: string;
  sections: PostSection[];
  cta?: {
    message: string;
    linkLabel: string;
    linkHref: string;
  };
};

export const posts: Post[] = [
  {
    slug: "nhin-thau-nguoi-dung",
    title: "Nhìn thấu người dùng qua hành trình customer journey",
    description:
      "Cách tôi xây dựng customer journey map để dẫn dắt chiến lược sản phẩm và đội ngũ đa chức năng.",
    category: "Thiết kế sản phẩm",
    displayDate: "28.09.2025",
    isoDate: "2025-09-28",
    summary:
      "Làm sao tiệm cận insight thật sự? Tôi chia sẻ bộ câu hỏi và template giúp nhóm sản phẩm ra quyết định nhanh.",
    heroImage:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1600&q=80",
    heroAlt: "Người đang viết nhật ký trên bàn gỗ",
    lede:
      "Customer journey map không nên chỉ dùng để treo trong phòng họp. Khi được dựng đúng cách, nó trở thành kim chỉ nam cho mọi quyết định sản phẩm.",
    sections: [
      {
        heading: "1. Bắt đầu từ câu hỏi “tại sao”",
        paragraphs: [
          "Trước khi phỏng vấn người dùng, tôi luôn dành một buổi workshop nhỏ với stakeholder để thống nhất mục tiêu. Chúng tôi trả lời các câu hỏi: đâu là khoảnh khắc sự thật, insight nào đang thiếu, quyết định nào cần được hỗ trợ. Điều này giúp tránh việc tạo ra bản đồ “đẹp để đó”."
        ]
      },
      {
        heading: "2. Thu thập dữ liệu đa chiều",
        paragraphs: [
          "Không chỉ dựa vào phỏng vấn định tính, tôi kết hợp dữ liệu hành vi, ticket hỗ trợ và phản hồi từ đội sales. Bức tranh hành trình chỉ sắc nét khi các góc nhìn cùng xuất hiện. Tôi dùng Notion làm nguồn lưu trữ trung tâm để mọi thành viên dễ dàng truy cập."
        ]
      },
      {
        heading: "3. Tối giản dữ liệu hành động",
        paragraphs: [
          "Thay vì đưa mọi chi tiết lên bản đồ, tôi chọn ra 5 cảm xúc chính và 3 friction lớn nhất. Với mỗi friction, team thống nhất hành động ưu tiên và người chịu trách nhiệm. Đây là phần biến customer journey thành công cụ vận hành thực sự."
        ]
      },
      {
        heading: "4. Khóa lịch bằng ceremony hằng tháng",
        paragraphs: [
          "Mỗi tháng, chúng tôi cùng nhìn lại bản đồ, cập nhật phát hiện mới và chia sẻ chiến thắng nhỏ. Ceremony này tạo thói quen để customer journey trở thành tài liệu sống thay vì bị bỏ quên."
        ]
      }
    ],
    cta: {
      message:
        "Nếu bạn muốn nhận template customer journey tôi đang sử dụng, hãy gửi lời nhắn để tôi chia sẻ bản cập nhật mới nhất.",
      linkLabel: "Gửi lời nhắn",
      linkHref: "/#contact"
    }
  },
  {
    slug: "clean-code-2025",
    title: "Clean code 2025: hơn cả chuyện format",
    description:
      "Bảy thói quen giúp codebase sạch và dễ mở rộng trong các đội ngũ phân tán nhiều múi giờ.",
    category: "Kỹ thuật",
    displayDate: "14.09.2025",
    isoDate: "2025-09-14",
    summary:
      "Từ modular hóa tới automation, tôi đúc kết 7 thói quen giúp team giữ chất lượng sản phẩm ở mức cao.",
    heroImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    heroAlt: "Lập trình viên đang xem code trên màn hình lớn",
    lede:
      "Format chỉ khiến câu chữ thẳng hàng, còn chất lượng nằm ở kiến trúc và thói quen đội ngũ. Đây là những nguyên tắc tôi áp dụng để giữ codebase khỏe mạnh khi làm việc phân tán.",
    sections: [
      {
        heading: "1. Đặt domain lên trước framework",
        paragraphs: [
          "Mỗi module mới đều bắt đầu với câu hỏi: “Nó giải quyết vấn đề domain nào?”. Thói quen này giúp kiến trúc tách khỏi framework và dễ thay đổi khi công nghệ xoay trục."
        ]
      },
      {
        heading: "2. Viết doc ngắn cho mỗi PR",
        paragraphs: [
          "Tôi yêu cầu mỗi pull request tóm tắt tác động lên business logic trong 3-4 câu. Reviewer hiểu được bối cảnh và thời gian trao đổi giảm gần 30%."
        ]
      },
      {
        heading: "3. Automation mọi thứ có thể tự động",
        paragraphs: [
          "Linter, formatter, unit test và visual regression đều chạy trong CI. Clean code không dựa vào “tự giác” mà trở thành hệ thống liên tục cảnh báo."
        ]
      },
      {
        heading: "4. Chia sẻ tri thức liên tục",
        paragraphs: [
          "Mỗi tháng chúng tôi tổ chức lightning talk 20 phút. Thành viên chia sẻ đoạn code tâm đắc hoặc tối ưu mới thực hiện. Văn hóa chia sẻ nuôi dưỡng codebase sạch hơn mọi quy trình khắt khe."
        ]
      }
    ],
    cta: {
      message:
        "Bạn muốn nhận checklist clean code dành cho đội phân tán? Hãy để lại thông tin, tôi sẽ gửi ngay bản PDF.",
      linkLabel: "Đăng ký nhận checklist",
      linkHref: "/#contact"
    }
  },
  {
    slug: "song-song-tu-do",
    title: "Sống sót & tự do trong thời đại làm việc từ xa",
    description:
      "Sáu gợi ý tôi áp dụng để duy trì năng lượng và sự kết nối khi làm việc từ xa toàn thời gian.",
    category: "Sự nghiệp",
    displayDate: "02.09.2025",
    isoDate: "2025-09-02",
    summary:
      "Từ góc làm việc tối giản tới cộng đồng đồng hành, đây là cách tôi thiết kế lại cuộc sống remote mà vẫn giữ kỷ luật.",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    heroAlt: "Hoàng hôn trên thành phố hiện đại",
    lede:
      "Làm việc ở bất kỳ đâu nghe hấp dẫn nhưng cũng dễ bào mòn sức lực. Đây là 4 thay đổi nhỏ giúp tôi vừa tự do vừa giữ kỷ luật.",
    sections: [
      {
        heading: "1. Tạo góc làm việc riêng",
        paragraphs: [
          "Một không gian cố định giúp não bộ phân biệt rõ chế độ tập trung và nghỉ ngơi. Tôi đầu tư bàn đứng, ánh sáng ấm và moodboard nhỏ để mỗi ngày đều có cảm hứng."
        ]
      },
      {
        heading: "2. Nghi thức mở và kết thúc ngày",
        paragraphs: [
          "Sáng nào tôi cũng viết 3 dòng nhật ký, chiều đến tổng kết điều biết ơn. Nghi thức ngắn nhưng giữ nhịp sinh hoạt và giúp tôi rời bàn làm việc đúng giờ."
        ]
      },
      {
        heading: "3. Chủ động cập nhật cho team",
        paragraphs: [
          "Làm việc từ xa cần sự rõ ràng. Tôi dùng video async và ghi chú ngắn để mọi người nắm bối cảnh nhanh, tránh các cuộc họp kéo dài ngoài kế hoạch."
        ]
      },
      {
        heading: "4. Tìm cộng đồng đồng hành",
        paragraphs: [
          "Coffee chat trực tuyến, meetup địa phương và các nhóm sở thích giúp tôi không cảm thấy cô đơn. Làm việc tự do không đồng nghĩa với việc phải làm một mình."
        ]
      }
    ],
    cta: {
      message:
        "Nếu bạn cũng đang tìm cộng đồng remote, hãy kết nối để cùng tổ chức một buổi coffee chat online.",
      linkLabel: "Kết nối ngay",
      linkHref: "/#contact"
    }
  }
];

export function getPosts() {
  return posts;
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
