import { OrderStatus } from "./overview";

export type ApiOrder = {
  _id: string;
  reference: string;
  trackingId: string;
  client_name: string;
  amount: number;
  duration: number | null;
  item: {
    name: string;
    description?: string;
    quantity: number;
    unit_price: number;
    pictures: { url: string; public_id: string }[];
  };
  status: string;
  transactionStatus: string;
  createdAt: string;
  paidAt?: string | null;
  shippedAt?: string;
  autoReleaseAt?: string;
};

export type ApiPageMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type OrdersApiResponse = {
  status: boolean;
  data: ApiOrder[];
  meta: ApiPageMeta;
};

export type OrderApiResponse = { status: boolean; data: ApiOrder };

export type VendorOrder = {
  id: string;
  reference: string;
  trackingId: string;
  itemName: string;
  quantity: number;
  amount: number;
  buyerName: string;
  picture: string | null;
  status: OrderStatus;
  deliveryDays: number | null;
  autoReleaseAt: string | null;
  paidAt: string | null;
  shippedAt: string | null;
  createdAt: string;
};

export type OrdersPage = { orders: VendorOrder[]; meta: ApiPageMeta };

export interface IShippedInterface {
  courrier_name: string;
  courrier_phone: string;
}

export type MarkShippedInput = {
  id: string;
} & IShippedInterface;
