import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SapService } from '../../services/sap.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payslips',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payslips.component.html',
  styleUrls: ['./payslips.component.css']
})
export class PayslipsComponent implements OnInit {
  payslipData: any[] = [];
  loading: boolean = false;
  error: string = '';
  currentUser: any;

  // Email Popup
  showEmailPopup: boolean = false;
  emailForm = {
    to: '',
    cc: '',
    subject: '',
    attachment: ''   // new field for showing attached PDF name
  };

  constructor(
    private sapService: SapService,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser && this.currentUser.id) {
      this.loadPayslipData(this.currentUser.id);
    }
  }

  loadPayslipData(empId: string): void {
    this.loading = true;
    this.error = '';

    this.sapService.fetchEmployeePayslip(empId).subscribe({
      next: (data: any[]) => {
        this.payslipData = data;
        this.loading = false;
      },
      error: (error: any) => {
        this.error = 'Failed to load payslip data';
        this.loading = false;
        console.error('Error loading payslip:', error);
      }
    });
  }

  formatCurrency(amount: string): string {
    return parseFloat(amount).toLocaleString('en-US', {
      style: 'currency',
      currency: 'EUR'
    });
  }

  formatHours(hours: string): string {
    return parseFloat(hours).toFixed(2) + ' hrs';
  }

  previewPdf(): void {
    if (!this.currentUser || !this.currentUser.id) {
      alert('User not logged in');
      return;
    }
    this.sapService.fetchPayslipPdf(this.currentUser.id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
      },
      error: (error: any) => {
        console.error('Error fetching PDF:', error);
        alert('Failed to load PDF');
      }
    });
  }

  downloadPdf(): void {
    if (!this.currentUser || !this.currentUser.id) {
      alert('User not logged in');
      return;
    }
    this.sapService.fetchPayslipPdf(this.currentUser.id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `payslip_${this.currentUser.id}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        console.error('Error downloading PDF:', error);
        alert('Failed to download PDF');
      }
    });
  }

  // Open/Close Popup
  openEmailPopup(): void {
    this.showEmailPopup = true;
    // Always set the attachment name when opening
    this.emailForm.attachment = `payslip_${this.currentUser.id}.pdf`;
  }
  closeEmailPopup(): void {
    this.showEmailPopup = false;
  }

  // Send Email API call with PDF
  sendEmail(): void {
    if (!this.emailForm.to) {
      alert('Recipient email is required');
      return;
    }

    // First fetch the PDF blob
    this.sapService.fetchPayslipPdf(this.currentUser.id).subscribe({
      next: (blob: Blob) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64data = (reader.result as string).split(',')[1]; // strip metadata

          const payload = {
            to: this.emailForm.to,
            cc: this.emailForm.cc,
            subject: this.emailForm.subject,
            empId: this.currentUser.id,
            attachment: {
              filename: `payslip_${this.currentUser.id}.pdf`,
              content: base64data,
              //mimetype: 'application/pdf'
            }
          };

          this.http.post('http://localhost:8000/send-email', payload).subscribe({
            next: (res: any) => {
              alert(res.message || 'Email sent successfully with attachment');
              this.closeEmailPopup();
            },
            error: (err) => {
              console.error('Error sending email:', err);
              alert('Failed to send email');
            }
          });
        };
        reader.readAsDataURL(blob);
      },
      error: (err) => {
        console.error('Error fetching PDF for email:', err);
        alert('Failed to fetch PDF for email');
      }
    });
  }
}
