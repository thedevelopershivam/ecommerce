const nodemailer = require('nodemailer');
const hbs = require("nodemailer-express-handlebars");
const path = require('path');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: "twinkle9997@gmail.com",
        pass: "edmc rwki vntm qmpf"
    }
})

const hasOptions = {
    viewEngine: {
        partialsDir: path.join(__dirname, '../views'),
        layoutsDir: path.join(__dirname, '../views'),
        defaultLayout: path.join(__dirname, '../views/OTPtemplates.handlebars'),
    },
    viewPath: path.join(__dirname, '../views')
}

transporter.use('compile', hbs(hasOptions));

const sendEmail = (to, subject, template, context) => {
    const mailOption = {
        from: "twinkle9997@gmail.com",
        to,
        subject,
        template,
        context,
    }

    transporter.sendMail(mailOption, function (err, info) {
        if (err) {
            console.log("ERROR 💥💥💥" + err);
        }
        else {
            console.log("successfully sent email");
        }
    })
}

module.exports = { sendEmail };