import OrderDetailContainer from "@/components/dashboard/orders/OrderDetailContainer";

type OrderDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

const OrderDetails = async ({ params }: OrderDetailsProps) => {
  const { id } = await params;

  return <OrderDetailContainer id={id} />;
};

export default OrderDetails;
