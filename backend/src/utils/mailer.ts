import nodemailer from 'nodemailer';

// Cấu hình tài khoản gửi mail
// Khởi tạo transporter (Lazy loading để đợi dotenv config)
let transporter: nodemailer.Transporter | null = null;

const getTransporter = () => {
  if (!transporter) {
    console.log('📧 Initializing mail transporter with:', process.env.EMAIL_USER);
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password',
      },
    });
  }
  return transporter;
};

// Thông báo khi có khách liên hệ
export const sendContactNotification = async (leadData: any) => {
  const { name, email, phone, message, propertyTitle } = leadData;

  const mailOptions = {
    from: `"HomeOS System" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
    subject: `[Yêu cầu tư vấn mới] - ${propertyTitle || 'Khách hàng quan tâm'}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; border: 1px solid #D4AF37;">
        <h2 style="color: #D4AF37;">Có yêu cầu tư vấn mới!</h2>
        <p>Thông tin khách hàng:</p>
        <p><b>Họ tên:</b> ${name}</p>
        <p><b>Điện thoại:</b> ${phone}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Bất động sản:</b> ${propertyTitle || 'Tư vấn chung'}</p>
        <p><b>Lời nhắn:</b> ${message}</p>
        <hr style="border: 0; border-top: 1px solid #eee;" />
        <p style="font-size: 11px; color: #999;">Gửi từ hệ thống HomeOS.</p>
      </div>
    `,
  };

  try {
    await getTransporter().sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending contact email:', error);
  }
};

// Thông báo khi có Admin đăng nhập
export const sendLoginNotification = async (userData: any, ip?: string) => {
  const { email, name } = userData;
  const now = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  const mailOptions = {
    from: `"HomeOS Security" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
    subject: `[Cảnh báo bảo mật] - Đăng nhập Admin thành công`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; border: 1px solid #ff4d4d;">
        <h2 style="color: #ff4d4d;">Cảnh báo đăng nhập hệ thống!</h2>
        <p>Tài khoản Quản trị vừa đăng nhập thành công vào hệ thống HomeOS.</p>
        <p><b>Tài khoản:</b> ${name} (${email})</p>
        <p><b>Thời gian:</b> ${now}</p>
        <p><b>Hành động:</b> Đăng nhập Dashboard</p>
        <br />
        <p style="background: #fff4f4; padding: 10px; border-left: 4px solid #ff4d4d; font-size: 13px;">
          Nếu không phải là bạn thực hiện hành động này, vui lòng thay đổi mật khẩu ngay lập tức.
        </p>
        <hr style="border: 0; border-top: 1px solid #eee;" />
        <p style="font-size: 11px; color: #999;">Hệ thống bảo mật HomeOS.</p>
      </div>
    `,
  };

  try {
    await getTransporter().sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending login email:', error);
  }
};

// Thông báo biến động giá cho thành viên
export const sendPriceAlert = async (userEmail: string, property: any, oldPrice: number) => {
  const formatPrice = (p: number) => `$${p.toLocaleString()}`;
  
  const mailOptions = {
    from: `"HomeOS Price Alert" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: `[Thông báo giảm giá] - ${property.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; border: 1px solid #D4AF37;">
        <h2 style="color: #D4AF37;">Cơ hội đầu tư mới!</h2>
        <p>Bất động sản bạn đang quan tâm vừa có sự thay đổi về giá:</p>
        <p><b>Dự án:</b> ${property.title}</p>
        <p><b>Giá cũ:</b> <del style="color: #999;">${formatPrice(oldPrice)}</del></p>
        <p><b>Giá mới:</b> <b style="color: #27ae60; font-size: 18px;">${formatPrice(property.price)}</b></p>
        <br />
        <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/properties/${property.id}" 
           style="background: #D4AF37; color: #000; padding: 12px 25px; text-decoration: none; font-weight: bold; border-radius: 4px; display: inline-block;">
          Xem chi tiết ngay
        </a>
        <hr style="border: 0; border-top: 1px solid #eee; margin-top: 20px;" />
        <p style="font-size: 11px; color: #999;">Bạn nhận được email này vì đã thêm dự án này vào danh sách yêu thích tại HomeOS.</p>
      </div>
    `,
  };

  try {
    await getTransporter().sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending price alert email:', error);
  }
};

// Phản hồi khách hàng từ Admin
export const sendAdminReply = async (contact: any, replyMessage: string) => {
  const { name, email, message, propertyTitle } = contact;

  const mailOptions = {
    from: `"HomeOS Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `[Phản hồi từ HomeOS] - Về yêu cầu tư vấn: ${propertyTitle || 'Hỗ trợ khách hàng'}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 25px; color: #333; line-height: 1.6; border-top: 4px solid #D4AF37; max-width: 600px; margin: auto; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
        <h2 style="color: #D4AF37; margin-bottom: 20px;">Kính chào ${name},</h2>
        <p>Cảm ơn bạn đã liên hệ với <b>HomeOS</b>. Chúng tôi đã nhận được yêu cầu tư vấn của bạn về:</p>
        <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #eee; margin-bottom: 20px; font-style: italic;">
          "${message}"
        </div>
        
        <p><b>Phản hồi từ chuyên viên tư vấn:</b></p>
        <div style="background: #fff8e1; padding: 20px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #ffe082;">
          ${replyMessage.replace(/\n/g, '<br/>')}
        </div>

        <p>Nếu bạn cần thêm thông tin hoặc muốn trao đổi trực tiếp, vui lòng phản hồi email này hoặc liên hệ hotline: <b>${process.env.ADMIN_PHONE || '0123 456 789'}</b>.</p>
        
        <br/>
        <p>Trân trọng,<br/><b>Đội ngũ HomeOS</b></p>
        
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0 15px 0;" />
        <p style="font-size: 11px; color: #999; text-align: center;">
          Đây là email tự động từ hệ thống quản trị HomeOS. Vui lòng không trả lời nếu không cần thiết.
        </p>
      </div>
    `,
  };

  try {
    console.log(`📧 Sending admin reply to: ${email}`);
    await getTransporter().sendMail(mailOptions);
    console.log(`✅ Admin reply sent successfully to: ${email}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending admin reply email:', error);
    return false;
  }
};

