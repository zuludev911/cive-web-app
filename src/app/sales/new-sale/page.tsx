import CustomerForm from "@/app/ui/customer/form";
import Products from "@/app/sales/ui/products";

export default function NewSale() {
  return (
    <div style={{ padding: 20 }}>
      <CustomerForm />
      <Products />
    </div>
  );
}
