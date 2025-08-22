import React from 'react'
import Input from '../ui/Input'
import { EditButton } from '../ui/Button';

function AddressSetting() {
  return (
    <div className="flex flex-col gap-6 shadow-lg p-7">
      <EditButton className="absolute top-1 right-3 "> Edit </EditButton>
      <Input
        label="Full Name"
        className="py-2"
        value="Shivam Mittal"
        attr={{ readOnly: true }}
      />

      <Input
        label="Line 1"
        className="py-2 w-full"
        value="Shivam Mittal"
        attr={{ readOnly: true }}
      />
      <Input
        label="Line 2"
        className="py-2 w-full"
        value="Shivam Mittal"
        attr={{ readOnly: true }}
      />

      <div className="w-full flex flex-col md:flex-row gap-6">
        <Input
          labelClassName="w-full"
          label="City"
          className="py-2"
          value="Rishikesh"
          attr={{ readOnly: true }}
        />
        <Input
          labelClassName="w-full"
          label="State"
          className="py-2"
          value="Uttarakhand"
          attr={{ readOnly: true }}
        />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6">
        <Input
          labelClassName="w-full"
          label="Landmark"
          className="py-2"
          value="near ram lila ground"
          attr={{ readOnly: true }}
        />
        <Input
          labelClassName="w-full"
          label="Country"
          className="py-2"
          value="USA"
          attr={{ readOnly: true }}
        />
      </div>
    </div>
  );
}

export default AddressSetting