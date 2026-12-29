import Swal from 'sweetalert2';

export const PICKME_MARKET_URL = 'https://bit.ly/online-order-pickme';
export const UBER_EATS_URL = 'https://bit.ly/online-petshop-order';

export interface OrderAlertOptions {
  itemName?: string;
}

/**
 * Displays a SweetAlert2 notice informing the customer that direct website
 * online ordering is still under development and provides direct buttons to
 * order through PickMe Market and Uber Eats.
 */
export function showOnlineOrderDevelopmentAlert(options: OrderAlertOptions = {}): void {
  const itemText = options.itemName
    ? `<p class="text-xs font-semibold text-[#D9782D] bg-orange-50 px-3 py-1.5 rounded-full inline-block mb-3">Selected item: ${escapeHtml(options.itemName)}</p>`
    : '';

  Swal.fire({
    icon: 'info',
    title: 'Online Order System Under Development',
    html: `
      <div class="text-center space-y-4 pt-1">
        ${itemText}
        <p class="text-sm text-gray-600 leading-relaxed">
          Our direct website online ordering system is currently still under development.
          You can place your order right now through <strong>PickMe Market</strong> or <strong>Uber Eats</strong> for fast delivery!
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href="${PICKME_MARKET_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-sm px-6 py-3 rounded-xl shadow-sm transition"
          >
            <span>Order on PickMe Market</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="${UBER_EATS_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-[#00B14F] hover:bg-green-700 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-sm transition"
          >
            <span>Order on Uber Eats</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    `,
    showConfirmButton: false,
    showCancelButton: true,
    cancelButtonText: 'Continue Browsing',
    cancelButtonColor: '#6B7280',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-3xl p-6',
      title: 'text-xl font-extrabold text-gray-900',
      cancelButton: 'rounded-xl font-bold text-xs px-5 py-2.5'
    }
  });
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

