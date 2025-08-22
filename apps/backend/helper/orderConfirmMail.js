const nodemailer = require('nodemailer');
const hbs = require('nodemailer-express-handlebars');
const path = require('path');

const orderConfirmMail = async (orderDetails, totalAmount, userAddress, userEmail) => {
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: "twinkle9997@gmail.com",
            pass: "wlmt jjvr nvqb qhur"
        }
    });

    // Configure handlebars
    transporter.use('compile', hbs({
        viewEngine: {
            partialsDir: path.join(__dirname, '../views'),
            layoutsDir: path.join(__dirname, '../views'),
            defaultLayout: path.join(__dirname, '../views/baseTemplates.handlebars'),
        },
        viewPath: path.join(__dirname, '../views')
    }));

    const mailOptions = {
        from: 'your-email@gmail.com',
        to: userEmail,
        subject: 'Your Order Confirmation',
        template: '../views/OrderSummaryTemplate',
        context: {
            orderId: orderDetails[0].orderId,
            products: orderDetails,
            totalAmount: totalAmount,
            userAddress: userAddress
        },
        attachments: [
            {
                filename: 'logo.png',
                path: path.join(__dirname, '../assets/images/logo/PujaKiDukan.png'),
                cid: 'logo'
            }
        ]
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error sending email:', error);
        } else {
            console.log('Email sent:', info.response);
        }
    });
};


module.exports = { orderConfirmMail };