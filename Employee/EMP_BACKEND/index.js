// const express = require('express');
// const axios = require('axios');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const nodemailer = require('nodemailer');
// const app = express();
// const PORT = 8000;

// // Middlewares
// app.use(cors());
// app.use(bodyParser.json());

// // SAP OData details
// const SAP_BASE_URL = 'http://AZKTLDS5CP.kcloud.com:8000/sap/opu/odata/sap/ZEMPLOYEE_PORTAL_SG_SRV';
// const SAP_USERNAME = 'K901664';
// const SAP_PASSWORD = 'A1234@678910z';

// // Employee login API
// app.post('/emplogin', async (req, res) => {
//     try {
//         const { EMP_ID, PASSWORD } = req.body;

//         if (!EMP_ID || !PASSWORD) {
//             return res.status(400).json({ error: 'EMP_ID and PASSWORD are required' });
//         }

//         // Exact OData URL format
//         const odataUrl = `${SAP_BASE_URL}/ZLOGIN_EMPSet(EMP_ID='${EMP_ID}',PASSWORD='${PASSWORD}')?$format=json`;

//         // Call SAP OData
//         const response = await axios.get(odataUrl, {
//             auth: {
//                 username: SAP_USERNAME,
//                 password: SAP_PASSWORD
//             },
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept': 'application/json'
//             }
//         });

//         return res.json(response.data);

//     } catch (error) {
//         console.error('Error calling SAP OData:', error.response?.data || error.message);
//         return res.status(500).json({
//             error: 'Failed to fetch data from SAP',
//             details: error.response?.data || error.message
//         });
//     }
// });

// // Start server
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });
 
// //EMPLOYEE PROFILE
 
// // EMPLOYEE PROFILE API
// app.post('/empprofile', async (req, res) => {
//     try {
//         const { Pernr } = req.body;

//         if (!Pernr) {
//             return res.status(400).json({ error: 'Pernr is required' });
//         }

//         // Exact OData URL format
//         const odataUrl = `${SAP_BASE_URL}/ZPROFILE_EMPSet?$filter=Pernr eq '${Pernr}'&$format=json`;

//         // Call SAP OData service
//         const response = await axios.get(odataUrl, {
//             auth: {
//                 username: SAP_USERNAME,
//                 password: SAP_PASSWORD
//             },
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept': 'application/json'
//             }
//         });

//         // Extract actual SAP data (standard SAP OData returns in d.results)
//         const profileData = response.data?.d?.results || [];

//         return res.json(profileData);

//     } catch (error) {
//         console.error('Error fetching profile from SAP:', error.response?.data || error.message);
//         return res.status(500).json({
//             error: 'Failed to fetch profile data from SAP',
//             details: error.response?.data || error.message
//         });
//     }
// });
 
// //EMPLOYEE LEAVE REQUEST
 
// app.post('/empleave', async (req, res) => {
//     try {
//         const { Pernr } = req.body;

//         if (!Pernr) {
//             return res.status(400).json({ error: 'Pernr is required' });
//         }

//         // Exact OData URL format
//         const odataUrl = `${SAP_BASE_URL}/ZLEAVE_REQ_EMPSet?$filter=Pernr eq '${Pernr}'&$format=json`;

//         // Call SAP OData
//         const response = await axios.get(odataUrl, {
//             auth: {
//                 username: SAP_USERNAME,
//                 password: SAP_PASSWORD
//             },
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept': 'application/json'
//             }
//         });

//         // Extract leave request data
//         const leaveData = response.data?.d?.results || [];

//         return res.json(leaveData);

//     } catch (error) {
//         console.error('Error fetching leave request from SAP:', error.response?.data || error.message);
//         return res.status(500).json({
//             error: 'Failed to fetch leave request data from SAP',
//             details: error.response?.data || error.message
//         });
//     }
// });
 
// //EMPLOYEE PAYSLIP DISPLAY
    
// app.post('/emppayslip', async (req, res) => {
//     try {
//         const { EmpId } = req.body;

//         if (!EmpId) {
//             return res.status(400).json({ error: 'EmpId is required' });
//         }

//         // Exact OData URL format
//         const odataUrl = `${SAP_BASE_URL}/ZPAYSLIP_EMPSet?$filter=EmpId eq '${EmpId}'&$format=json`;

//         // Call SAP OData
//         const response = await axios.get(odataUrl, {
//             auth: {
//                 username: SAP_USERNAME,
//                 password: SAP_PASSWORD
//             },
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept': 'application/json'
//             }
//         });

//         // Extract payslip data
//         const payslipData = response.data?.d?.results || [];

//         return res.json(payslipData);

//     } catch (error) {
//         console.error('Error fetching payslip data from SAP:', error.response?.data || error.message);
//         return res.status(500).json({
//             error: 'Failed to fetch payslip data from SAP',
//             details: error.response?.data || error.message
//         });
//     }
// });

// //EMPLOYEE PAYSLIP PDF FORM
// app.post('/emppayslip-pdf', async (req, res) => {
//     try {
//         const { Pernr } = req.body;
//         if (!Pernr) {
//             return res.status(400).json({ error: 'Pernr is required' });
//         }
//         // OData URL for PDF
//         const odataUrl = `${SAP_BASE_URL}/ZPAYSLIP_FORM_EMPSet('${Pernr}')/$value`;
//         const response = await axios.get(odataUrl, {
//             auth: {
//                 username: SAP_USERNAME,
//                 password: SAP_PASSWORD,
//             },
//             responseType: 'arraybuffer', // Important for PDF data
//             headers: {
//                 Accept: 'application/pdf',
//             }
//         });
//         res.setHeader('Content-Type', 'application/pdf');
//         res.setHeader('Content-Disposition', `attachment; filename=payslip_${Pernr}.pdf`);
//         res.send(response.data);
//     } catch (error) {
//         console.error('❌ Payslip PDF Fetch Error:', error.message);
//         res.status(500).json({
//             message: 'Failed to fetch payslip PDF from SAP',
//             details: error.message
//         });
//     }
// });
 

// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });
 


const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const app = express();
const PORT = 8000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// SAP OData details
const SAP_BASE_URL = 'http://AZKTLDS5CP.kcloud.com:8000/sap/opu/odata/sap/ZEMPLOYEE_PORTAL_SG_SRV';
const SAP_USERNAME = 'K901664';
const SAP_PASSWORD = 'A1234@678910z';

// Employee login API
app.post('/emplogin', async (req, res) => {
    try {
        const { EMP_ID, PASSWORD } = req.body;

        if (!EMP_ID || !PASSWORD) {
            return res.status(400).json({ error: 'EMP_ID and PASSWORD are required' });
        }

        const odataUrl = `${SAP_BASE_URL}/ZLOGIN_EMPSet(EMP_ID='${EMP_ID}',PASSWORD='${PASSWORD}')?$format=json`;

        const response = await axios.get(odataUrl, {
            auth: {
                username: SAP_USERNAME,
                password: SAP_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        return res.json(response.data);

    } catch (error) {
        console.error('Error calling SAP OData:', error.response?.data || error.message);
        return res.status(500).json({
            error: 'Failed to fetch data from SAP',
            details: error.response?.data || error.message
        });
    }
});

// EMPLOYEE PROFILE API
app.post('/empprofile', async (req, res) => {
    try {
        const { Pernr } = req.body;

        if (!Pernr) {
            return res.status(400).json({ error: 'Pernr is required' });
        }

        const odataUrl = `${SAP_BASE_URL}/ZPROFILE_EMPSet?$filter=Pernr eq '${Pernr}'&$format=json`;

        const response = await axios.get(odataUrl, {
            auth: {
                username: SAP_USERNAME,
                password: SAP_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        const profileData = response.data?.d?.results || [];
        return res.json(profileData);

    } catch (error) {
        console.error('Error fetching profile from SAP:', error.response?.data || error.message);
        return res.status(500).json({
            error: 'Failed to fetch profile data from SAP',
            details: error.response?.data || error.message
        });
    }
});

// EMPLOYEE LEAVE REQUEST
app.post('/empleave', async (req, res) => {
    try {
        const { Pernr } = req.body;

        if (!Pernr) {
            return res.status(400).json({ error: 'Pernr is required' });
        }

        const odataUrl = `${SAP_BASE_URL}/ZLEAVE_REQ_EMPSet?$filter=Pernr eq '${Pernr}'&$format=json`;

        const response = await axios.get(odataUrl, {
            auth: {
                username: SAP_USERNAME,
                password: SAP_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        const leaveData = response.data?.d?.results || [];
        return res.json(leaveData);

    } catch (error) {
        console.error('Error fetching leave request from SAP:', error.response?.data || error.message);
        return res.status(500).json({
            error: 'Failed to fetch leave request data from SAP',
            details: error.response?.data || error.message
        });
    }
});

// EMPLOYEE PAYSLIP DISPLAY
app.post('/emppayslip', async (req, res) => {
    try {
        const { EmpId } = req.body;

        if (!EmpId) {
            return res.status(400).json({ error: 'EmpId is required' });
        }

        const odataUrl = `${SAP_BASE_URL}/ZPAYSLIP_EMPSet?$filter=EmpId eq '${EmpId}'&$format=json`;

        const response = await axios.get(odataUrl, {
            auth: {
                username: SAP_USERNAME,
                password: SAP_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        const payslipData = response.data?.d?.results || [];
        return res.json(payslipData);

    } catch (error) {
        console.error('Error fetching payslip data from SAP:', error.response?.data || error.message);
        return res.status(500).json({
            error: 'Failed to fetch payslip data from SAP',
            details: error.response?.data || error.message
        });
    }
});

// EMPLOYEE PAYSLIP PDF FORM
app.post('/emppayslip-pdf', async (req, res) => {
    try {
        const { Pernr } = req.body;
        if (!Pernr) {
            return res.status(400).json({ error: 'Pernr is required' });
        }

        const odataUrl = `${SAP_BASE_URL}/ZPAYSLIP_FORM_EMPSet('${Pernr}')/$value`;

        const response = await axios.get(odataUrl, {
            auth: {
                username: SAP_USERNAME,
                password: SAP_PASSWORD,
            },
            responseType: 'arraybuffer',
            headers: {
                Accept: 'application/pdf',
            }
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=payslip_${Pernr}.pdf`);
        res.send(response.data);

    } catch (error) {
        console.error('❌ Payslip PDF Fetch Error:', error.message);
        res.status(500).json({
            message: 'Failed to fetch payslip PDF from SAP',
            details: error.message
        });
    }
});

app.post("/send-email", async (req, res) => {
    const { to, subject, body, payslipData, pdfAttachment } = req.body;
    console.log('Email request received:', { to, subject, hasPdfAttachment: !!pdfAttachment, payslipData: payslipData ? 'Present' : 'Not present' });
 
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'sujainitha@gmail.com', // Replace with your Gmail
            pass: 'vyxo ejel kyka bslm'     // Replace with your Gmail app password
        }
    });
 
    let pdfBuffer = null;
    if (pdfAttachment) {
        try {
            pdfBuffer = Buffer.from(pdfAttachment, 'base64');
            console.log('PDF converted successfully, size:', pdfBuffer.length, 'bytes');
        } catch (error) {
            console.error('Error converting PDF:', error);
            return res.status(400).json({ error: 'Invalid PDF data' });
        }
    }
 
    const mailOptions = {
        from: 'your-email@gmail.com', // Replace with your email
        to: to,
        subject: subject,
        html: body,
        attachments: pdfBuffer ? [{
            filename: `payslip_${payslipData?.employeeId || 'employee'}_${payslipData?.month || 'month'}_${payslipData?.year || 'year'}.pdf`,
            content: pdfBuffer,
            contentType: 'application/pdf'
        }] : []
    };
 
    try {
        console.log('Sending email to:', to);
        console.log('Email subject:', subject);
        console.log('Has PDF attachment:', !!pdfBuffer);
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
        res.json({ success: true, message: 'Email sent successfully with PDF attachment' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send email: ' + error.message });
    }
});
 

// SEND EMAIL
// app.post("/send-email", async (req, res) => {
//     const { to, subject, body, payslipData, pdfAttachment } = req.body;
//     console.log('Email request received:', { to, subject, hasPdfAttachment: !!pdfAttachment, payslipData: payslipData ? 'Present' : 'Not present' });

//     const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//             user: 'sujainitha@gmail.com', // ✅ keep same as "from"
//             pass: 'vyxo ejel kyka bslm'
//         }
//     });

//     let pdfBuffer = null;
//     if (pdfAttachment) {
//         try {
//             pdfBuffer = Buffer.from(pdfAttachment, 'base64');
//             console.log('PDF converted successfully, size:', pdfBuffer.length, 'bytes');
//         } catch (error) {
//             console.error('Error converting PDF:', error);
//             return res.status(400).json({ error: 'Invalid PDF data' });
//         }
//     }

//     const mailOptions = {
//         from: 'sujainitha@gmail.com', // ✅ must match auth.user
//         to: to,
//         subject: subject,
//         html: body,
//         attachments: pdfBuffer ? [{
//             filename: `payslip_${payslipData?.employeeId || 'employee'}_${payslipData?.month || 'month'}_${payslipData?.year || 'year'}.pdf`,
//             content: pdfBuffer,
//             contentType: 'application/pdf'
//         }] : []
//     };

//     try {
//         console.log('Sending email to:', to);
//         console.log('Email subject:', subject);
//         console.log('Has PDF attachment:', !!pdfBuffer);
//         await transporter.sendMail(mailOptions);
//         console.log('Email sent successfully');
//         res.json({ success: true, message: 'Email sent successfully with PDF attachment' });
//     } catch (error) {
//         console.error('Email error:', error);
//         res.status(500).json({ error: 'Failed to send email: ' + error.message });
//     }
// });

// ✅ Only ONE app.listen
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
