declare namespace MidtransSnap {
  /**
   * Callback ketika transaksi berhasil diselesaikan (Status Code: 200)
   */
  type SuccessCallback = (result: SnapResult) => void;

  /**
   * Callback ketika transaksi masih menggantung/pending (Status Code: 201)
   */
  type PendingCallback = (result: SnapResult) => void;

  /**
   * Callback ketika terjadi kesalahan atau transaksi gagal
   */
  type ErrorCallback = (result: SnapResult) => void;

  /**
   * Callback ketika user menutup pop-up Snap sebelum menyelesaikan pembayaran
   */
  type CloseCallback = () => void;

  /**
   * Struktur data hasil/response dari Midtrans Snap API
   */
  interface SnapResult {
    status_code?: string;
    status_message?: string;
    transaction_id?: string;
    order_id?: string;
    gross_amount?: string;
    payment_type?: string;
    transaction_time?: string;
    transaction_status?: string;
    fraud_status?: string;
    finish_redirect_url?: string;
    [key: string]: any; // Untuk menangani payload dinamis lainnya dari gateway
  }

  /**
   * Opsi konfigurasi standar untuk metode `snap.pay()`
   */
  interface SnapOptions {
    onSuccess?: SuccessCallback;
    onPending?: PendingCallback;
    onError?: ErrorCallback;
    onClose?: CloseCallback;
    skipOrderSummary?: boolean;
    autoCloseDelay?: number;
    language?: "id" | "en" | string;
    enabledPayments?: string[];
    skipCustomerDetails?: boolean;
    showOrderId?: boolean;
    isDemoMode?: boolean;
    creditCardNumber?: string;
    creditCardCvv?: string;
    creditCardExpiry?: string;
    customerEmail?: string;
    customerPhone?: string;
    uiMode?: "deeplink" | "qr" | string;
    gopayMode?: string;
    selectedPaymentType?: string;
    hideCloseButton?: boolean;
  }

  /**
   * Opsi konfigurasi tambahan khusus ketika menggunakan metode `snap.embed()`
   */
  interface SnapEmbedOptions extends SnapOptions {
    /**
     * ID dari elemen HTML container (misal: 'snap-container')
     * tempat di mana iframe Snap akan dimasukkan.
     */
    embedId: string;
  }

  /**
   * Interface utama untuk objek global `snap`
   */
  interface SnapIframe {
    /**
     * Menginisialisasi SDK Snap dengan Client Key.
     * Biasanya dipanggil otomatis jika Anda menyertakan atribut `data-client-key` pada script tag.
     */
    init(clientKey: string): void;

    /**
     * Membuka payment page Snap dalam bentuk Pop-up / Modal standar.
     * @param snapToken Token transaksi yang didapatkan dari Backend Midtrans
     * @param options Callback dan konfigurasi tampilan UI tambahan
     */
    pay(snapToken: string, options?: SnapOptions): void;

    /**
     * Memasukkan (embed) payment page Snap langsung ke dalam elemen HTML tertentu di halaman Anda.
     * @param snapToken Token transaksi yang didapatkan dari Backend Midtrans
     * @param options Wajib menyertakan `embedId` berupa ID container HTML
     */
    embed(snapToken: string, options: SnapEmbedOptions): void;

    /**
     * Memaksa pop-up Snap untuk muncul (jika dalam state tersembunyi).
     */
    show(): void;

    /**
     * Menutup / menyembunyikan pop-up Snap dan mengembalikan state ke `initialized`.
     */
    hide(): void;

    /**
     * Meriset instance Snap, menghapus iframe dari DOM, dan membersihkan event listener.
     */
    reset(): void;
  }
}

/**
 * Mendaftarkan objek `snap` ke dalam scope global `window` di browser.
 */
interface Window {
  snap: MidtransSnap.SnapIframe;
}

declare const snap: MidtransSnap.SnapIframe;
