"use client";

import Modal from "@/components/ui/Modal";
import CreatePaymentRequestForm from "./CreatePaymentRequestForm";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { useAppSelector } from "@/store/hooks/useSelector";
import { closeCreateRequest } from "@/store/slices/uiSlice";

export default function CreatePaymentRequestModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.createRequestOpen);
  const close = () => dispatch(closeCreateRequest());

  return (
    <Modal open={open} onClose={close} title="New payment request">
      <CreatePaymentRequestForm onSuccess={close} onCancel={close} />
    </Modal>
  );
}
