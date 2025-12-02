export default function CheckoutStatus({ compraStatus }) {
  const aprobado = compraStatus.status === 'approved';
  //const aprobado = false;

  return (
    <div>
              <table className={aprobado ? 'checkout-status aprobado' : 'checkout-status rechazado'}>
                <thead>
                    <tr>
                        <th colSpan="2">Pago {aprobado ? 'aprobado' : 'rechazado'}</th>
                    </tr>
                    <tr>
                        <th>Status</th>
                        <th>{ compraStatus.status !== 'null'  ? compraStatus.status  : '' }</th>
                    </tr>
                    <tr>
                        <th>Payment Id</th>
                        <th>{ compraStatus.payment_id !== 'null'  ? compraStatus.payment_id  : ''  }</th>
                    </tr>
                    <tr>
                        <th>Merchant Order Id</th>
                        <th>{ compraStatus.merchant_order_id !== 'null'  ? compraStatus.merchant_order_id  : '' }</th>
                    </tr>
                </thead>
              </table>
    </div>
  );
}