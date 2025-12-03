// Payment Gateway Integration for Nepal
// Supporting eSewa and Khalti

export interface PaymentConfig {
  merchantId: string;
  secretKey: string;
  successUrl: string;
  failureUrl: string;
}

export interface PaymentRequest {
  amount: number;
  bookingId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  error?: string;
}

// eSewa Integration
export class ESewaPayment {
  private config: PaymentConfig;

  constructor(config: PaymentConfig) {
    this.config = config;
  }

  async initiatePayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // eSewa API integration
      // This is a placeholder - implement actual eSewa API calls
      const paymentUrl = `https://esewa.com.np/epay/main`;
      
      const params = new URLSearchParams({
        amt: request.amount.toString(),
        psc: '0',
        pdc: '0',
        txAmt: '0',
        tAmt: request.amount.toString(),
        pid: request.bookingId,
        scd: this.config.merchantId,
        su: this.config.successUrl,
        fu: this.config.failureUrl,
      });

      return {
        success: true,
        paymentUrl: `${paymentUrl}?${params.toString()}`,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async verifyPayment(transactionId: string): Promise<boolean> {
    try {
      // Verify payment with eSewa
      // This is a placeholder - implement actual verification
      return true;
    } catch (error) {
      return false;
    }
  }
}

// Khalti Integration
export class KhaltiPayment {
  private config: PaymentConfig;

  constructor(config: PaymentConfig) {
    this.config = config;
  }

  async initiatePayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Khalti API integration
      // This is a placeholder - implement actual Khalti API calls
      const response = await fetch('https://khalti.com/api/v2/payment/initiate/', {
        method: 'POST',
        headers: {
          'Authorization': `Key ${this.config.secretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          return_url: this.config.successUrl,
          website_url: process.env.NEXT_PUBLIC_APP_URL,
          amount: request.amount * 100, // Khalti expects amount in paisa
          purchase_order_id: request.bookingId,
          purchase_order_name: 'GharSewa Service Booking',
          customer_info: {
            name: request.customerName,
            email: request.customerEmail,
            phone: request.customerPhone,
          },
        }),
      });

      const data = await response.json();

      if (data.pidx) {
        return {
          success: true,
          paymentUrl: data.payment_url,
          transactionId: data.pidx,
        };
      }

      return {
        success: false,
        error: 'Payment initiation failed',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async verifyPayment(transactionId: string): Promise<boolean> {
    try {
      // Verify payment with Khalti
      const response = await fetch(`https://khalti.com/api/v2/payment/verify/`, {
        method: 'POST',
        headers: {
          'Authorization': `Key ${this.config.secretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pidx: transactionId,
        }),
      });

      const data = await response.json();
      return data.status === 'Completed';
    } catch (error) {
      return false;
    }
  }
}

// Payment Factory
export function createPaymentGateway(method: 'esewa' | 'khalti') {
  const config: PaymentConfig = {
    merchantId: method === 'esewa' 
      ? process.env.ESEWA_MERCHANT_ID! 
      : process.env.KHALTI_PUBLIC_KEY!,
    secretKey: method === 'esewa'
      ? process.env.ESEWA_SECRET_KEY!
      : process.env.KHALTI_SECRET_KEY!,
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
    failureUrl: `${process.env.NEXT_PUBLIC_APP_URL}/payment/failure`,
  };

  return method === 'esewa' 
    ? new ESewaPayment(config) 
    : new KhaltiPayment(config);
}


