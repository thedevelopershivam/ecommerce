import React from "react";
import Input from "../ui/Input";

function AccountSetting() {
  return (
    <div className="flex flex-col gap-6 shadow-lg p-7">
      <Input
        label="Username"
        placeholder="username"
        className="py-2"
        value="Shivam Mittal"
        attr={{ readOnly: true }}
      />

      <Input
        label="Email"
        type="email"
        placeholder="your email"
        className="py-2"
        attr={{ readOnly: true }}
        value="twinkle9997@gmail.com"
      />

      <Input
        type="text"
        label="Country"
        className="py-2"
        value="Country Name"
        attr={{ readOnly: true }}
      />

      <Input
        label="Mobile"
        type="number"
        className="py-2"
        value="9997077644"
        attr={{ readOnly: true }}
      />
    </div>
  );
}

export default AccountSetting;
