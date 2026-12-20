import StateSelect from "./StateSelect";

/** Name, contact and delivery address: the same fields for signing up and for checkout. */
export default function AddressFields({ values = {} }: { values?: Record<string, string> }) {
  return (
    <div className="form-grid">
      <label>
        Full name
        <input name="name" autoComplete="name" defaultValue={values.name} minLength={2} required />
      </label>
      <label>
        Mobile number (WhatsApp)
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit number" defaultValue={values.phone} required />
      </label>
      <label className="wide">
        Email
        <input name="email" type="email" autoComplete="email" defaultValue={values.email} required />
      </label>
      <label className="wide">
        Address (house, street, area)
        <input name="address" autoComplete="street-address" defaultValue={values.address} minLength={5} required />
      </label>
      <label>
        City
        <input name="city" autoComplete="address-level2" defaultValue={values.city} required />
      </label>
      <label>
        Pincode
        <input name="pincode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" maxLength={6} title="6-digit pincode" defaultValue={values.pincode} required />
      </label>
      <StateSelect value={values.state} />
    </div>
  );
}
