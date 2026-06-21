export const listParams: any = ['d', 'p', 'a', 'r'];
export const sellerFields: any = [
    { label: 'Business Partner', value: 'businessPartner', isCheck: true, width: '150px' },
    { label: 'Business Partner Code', value: 'businessPartnerCode', isCheck: true, width: '200px' },
    { label: 'Created On', value: 'createDate', isCheck: true, width: '180px' },
    { label: 'City', value: 'city', isCheck: true, width: '140px' },
    { label: 'State', value: 'state', isCheck: true, width: '140px' },
    { label: 'Country', value: 'country', isCheck: true, width: '140px' },
    { label: 'Pin Code', value: 'pincode', isCheck: false, width: '140px' },
    { label: 'Currency', value: 'currency', isCheck: false, width: '140px' },
    { label: 'Record Status', value: 'recordStatus', isCheck: true, width: '160px' },
    { label: 'Store Name', value: 'storeName', isCheck: false, width: '140px' },
    { label: 'GST Number', value: 'gstNumber', isCheck: false, width: '200px' },
    { label: 'Brand Name', value: 'brandName', isCheck: false, width: '140px' },
    { label: 'Sales Rating', value: 'salesRating', isCheck: false, width: '150px' },
    { label: 'Payment Rating', value: 'paymentRating', isCheck: false, width: '150px' },
    { label: 'Transit Days', value: 'transitDays', isCheck: false, width: '100px' },
    { label: 'Balance', value: 'balance', isCheck: false, width: '100px' },
    { label: 'Over due', value: 'overDuebalance', isCheck: false, width: '150px' },
    { label: 'Account group', value: 'accountGroup', isCheck: false, width: '140px' },
    { label: 'SL Account', value: 'slAccount', isCheck: false, width: '220px' },
    { label: 'Tax Rate', value: 'taxRates', isCheck: false, width: '100px' },
    { label: 'Payment Term', value: 'paymentTerm', isCheck: false, width: '140px' },
    { label: 'Mode Of Payment', value: 'modeOfPayment', isCheck: false, width: '150px' },
    { label: 'Overdue Days', value: 'overdueDays', isCheck: false, width: '100px' },
    { label: 'Credit Limit', value: 'creditLimit', isCheck: false, width: '100px' },
    { label: 'Credit Hold Amount', value: 'creditHoldAmount', isCheck: false, width: '200px' },
    { label: 'Credit Hold', value: 'isCreditHold', isCheck: false, width: '140px' },
    { label: 'Overdue Hold', value: 'isOverdueHold', isCheck: false, width: '140px' },
    { label: 'Payment Reminder', value: 'paymentReminder', isCheck: false, width: '140px' },
    { label: 'Business Model', value: 'businessModel', isCheck: false, width: '140px' },
    { label: 'Business Category', value: 'businessCategory', isCheck: false, width: '140px' },
    { label: 'Primary Product Category', value: 'primaryProductCategory', isCheck: false, width: '240px' },
    { label: 'Domestic', value: 'domestic', isCheck: false, width: '220px' },
    { label: 'PAN No', value: 'panNo', isCheck: false, width: '220px' },
    { label: 'Aadhar No', value: 'aadharNo', isCheck: false, width: '220px' },
    { label: 'MSME No', value: 'msmeNo', isCheck: false, width: '220px' },
    { label: 'PF No', value: 'pfNo', isCheck: false, width: '220px' },
    { label: 'ESI No', value: 'esiNo', isCheck: false, width: '220px' },
];
export const actionsKeys: any = {
    edit: 'Edit',
    view: 'View',
    delete: 'Delete',
    viewApprovalWorkflow: 'View Approval Workflow'
}
export const actionBtns: any = [
    { text: actionsKeys['edit'], icon: 'https://i.postimg.cc/HW82G1bj/pencil.png' },
    { text: actionsKeys['view'], icon: 'https://i.postimg.cc/mrdw4bdm/eye.png' },
    { text: actionsKeys['delete'], icon: 'https://i.postimg.cc/x15GGfVt/recycle-bin.png' },
    { text: actionsKeys['viewApprovalWorkflow'] }
]
type CityData = {
    [key: string]: {
        state: string;
        country: string;
        pincode: number;
    }
};
export const cityData: CityData = {
    warangal: { state: "Telangana", country: "India", pincode: 506002 },
    chennai: { state: "Tamil Nadu", country: "India", pincode: 506002 },
    mumbai: { state: "Maharashtra", country: "India", pincode: 506002 },
};
export const addressType = [
    { label: 'Billing Address', value: 'Billing Address' },
    { label: 'Shipping Address', value: 'Shipping Address' },
    { label: 'Sold Address', value: 'Sold Address' }
]
export const accountType = [
    { label: 'Saving Account', value: 'Saving Account' },
    { label: 'Current Account', value: 'Current Account' }
]
export const myColumns = [
    { field: 'addressType', header: 'Address Type', isCheck: true, isDefault: true, id: 1, width: '180px' },
    { field: 'businessParther', header: 'Business Parther', isCheck: true, isDefault: true, id: 2, width: '180px' },
    { field: 'addressA', header: 'Address A', isCheck: true, isDefault: true, id: 3, width: '180px' },
    { field: 'addressB', header: 'Address B', isCheck: true, isDefault: true, id: 4, width: '180px' },
    { field: 'landmark', header: 'Landmark', isCheck: true, isDefault: true, id: 5, width: '140px' },
    { field: 'city', header: 'City', isCheck: true, isDefault: true, id: 6, width: '140px' },
    { field: 'state', header: 'State', isCheck: true, isDefault: true, id: 7, width: '140px' },
    { field: 'country', header: 'Country', isCheck: true, isDefault: true, id: 8, width: '140px' },
    { field: 'pincode', header: 'Pincode', isCheck: true, isDefault: true, id: 9, width: '140px' },
    { field: 'isDefault', header: 'Default', isCheck: true, isDefault: true, id: 10, width: '140px', type: 'boolean' }
];
export const bankColumns = [
    { field: 'accountHolderName', header: 'Account Holder Name', isCheck: true, isDefault: true, id: 1, width: '200px' },
    { field: 'accountNumber', header: 'Account No', isCheck: true, isDefault: true, id: 2, width: '200px' },
    { field: 'confirmAccountNumber', header: 'Confirm Account Number', isCheck: true, isDefault: true, id: 3, width: '250px' },
    { field: 'accountType', header: 'Account Type', isCheck: true, isDefault: true, id: 4, width: '180px' },
    { field: 'bankName', header: 'Bank Name', isCheck: true, isDefault: true, id: 5, width: '180px' },
    { field: 'branchName', header: 'Branch Name', isCheck: true, isDefault: true, id: 6, width: '180px' },
    { field: 'ifscCode', header: 'IFSC Code', isCheck: true, isDefault: true, id: 7, width: '180px' },
    { field: 'address', header: 'Address', isCheck: true, isDefault: true, id: 8, width: '180px' },
];


export const getAllUser = [
    // {field:'u_firstname', header:'Firstname',isCheck:true,isDefault:true,id:2,width:'180px'},
    { field: 'fullName', header: 'Full name', isCheck: true, isDefault: true, id: 3, width: '250px' },
    { field: 'u_username', header: 'Username', isCheck: true, isDefault: true, id: 4, width: '200px' },
    { field: 'u_email', header: 'Email', isCheck: true, isDefault: true, id: 5, width: '300px' },
    { field: 'cretedOnDate', header: 'Created On', isCheck: true, isDefault: true, id: 6, width: '250px' },
    { field: 'lastLoginDate', header: 'Login Date', isCheck: true, isDefault: true, id: 7, width: '250px' }
]

export const levelOfPermissions = [
    { field: 'level', header: 'Level', width: '50px' },
    { field: 'name', header: 'Name', width: '250px' },
    { field: 'date', header: 'Date', width: '150px' }
]
// originator,approved,pending,skipped,returned,rejected
export const status = [
    { field: 'originator', header: 'Originator', color: 'lightblue' },
    { field: 'approved', header: 'Approved', color: 'lightgreen' },
    { field: 'pending', header: 'Pending', color: '#e9e977' },
    { field: 'skipped', header: 'Skipped', color: '#6969af' },
    { field: 'returned', header: 'Returned', color: '#88a988' },
    { field: 'rejected', header: 'Rejected', color: '#e13b3b' }
]
export const adminWorkFlow = [
    { field: 'unit', header: 'Unit', width: '150px' },
    { field: 'level', header: 'Level', width: '100px' },
    { field: 'assignedToUser', header: 'Assigned To User', width: '200px' },
    { field: 'valueBased', header: 'ValueBased', width: '100px' },
    { field: 'minValue', header: 'Min Value', width: '100px' },
    { field: 'maxValue', header: 'MaxValue', width: '100px' },
    { field: 'mailTo', header: 'Mail To', width: '250px' },
    { field: 'remarks', header: 'Remarks', width: '200px' }
]

export const generalField = [
    { key: 'businessPartner', label: 'Business Partner', width: '250px' },
    { key: 'businessPartnerCode', label: 'Partner Code', width: '250px' },
    { key: 'actualPartner', label: 'Actual Partner', width: '150px' },
    { key: 'city', label: 'City', width: '100px' },
    { key: 'state', label: 'State', width: '100px' },
    { key: 'country', label: 'Country', width: '100px' },
    { key: 'pincode', label: 'Pincode', width: '100px' },
    { key: 'currency', label: 'Currency', width: '100px' },
    { key: 'website', label: 'Website', width: '200px' }
];

export const basicField = [
    { key: 'storeName', label: 'Store Name', width: '100px' },
    { key: 'gstNumber', label: 'GST Number', width: '200px' },
    { key: 'brandName', label: 'Brand Name', width: '100px' },
    { key: 'salesRating', label: 'Sales Rating', width: '200px' },
    { key: 'paymentRating', label: 'Payment Rating', width: '200px' },
    { key: 'transitDays', label: 'Transit Days', width: '100px' },
    { key: 'balance', label: 'Balance', width: '100px' },
    { key: 'overDuebalance', label: 'OverDue balance', width: '150px' },
    { key: 'remarks', label: 'Remarks', width: '100px' }
]
// master list type 1
export const region = [
    { field: 'masterTypes', header: ' Master Type', width: '300px', screens:['add', 'list', 'filter'] },
    { field: 'code', header: 'Code', width: '300px',screens:['add', 'list', 'filter'] },
    { field: 'description', header: 'Description', width: '300px',screens:['add','list'] },
    { field: 'remarks', header:'Remarks', width:'250px',screens:['add',]},
    { field: 'createdOn', header: 'Created On', width: '250px',screens:['list'] },
    { field: 'createdBy', header: 'Created By', width: '250px', screens:['list'] }
]
//master list type 2
export const currency = [
    { field: 'currencyCode', header:'Currency code', width:'300px', screens:['add', 'list','filter']},
    { field: 'description', header:'Description', width:'300px',screens:['add','list']},
    { field: 'symbol', header:'Symbol', width:'250px', screen:['add','list']},
    { field: 'remarks', header:'Remarks', width:'250px', screens:['add','list']},
    { field: 'createdOn', header: 'Created On', width: '250px',screens:['list'] },
    { field: 'createdBy', header: 'Created By', width: '250px', screens:['list'] }
]
//master list type 3
export const modeOfPayment = [
    { field: 'code', header:'Code', width:'300px', screens:['add','list','filter']},
    { field: 'description', header:'Description',width:'250px', screens:['add','list']},
    { field: 'remarks', header:'Remarks',width:'250px', screens:['add','list']},
    { field: 'workFlow status', header:'WorkFlow Status',width:'250px' ,screens:['list']},
    { field: 'createdOn', header: 'Created On', width: '250px',screens:['list'] },
    { field: 'createdBy', header: 'Created By', width: '250px', screens:['list'] }
]
export const list = [
    { label: 'Master List', value: 'masterList' }
]
export const masterdropDown = [
    {label:'Region Master', value:'regionMaster',link:'/user/region'},
    {label:'Currency Master', value:'currencyMaster',link:'/user/currency'},
    {label:'Unit Of Measurement Master', value:'unitMeasurement',link:'/user/unit-of-measurement'},
    {label:'Business Unit Master', value:'businessUnitMaster',link:'/user/business-unit'},
    {label:'Group Master', value:'groupMaster',link:'/user/group-master'},
    {label:'Material Service Group', value:'materialServiceGroup',link:'/user/material-service'},
    {label:'Manufacturer Master', value:'manufacturerMaster',link:'/user/manufacturerMaster'},
    {label:'Industry Master', value:'industryMaster',link:'/user/industry-master'},
    {label:'Mode of Transport', value:'modeOfTransport',link:'/user/mode-of-transport'},
    {label:'Material Type Master', value:'materialTypeMaster',link:'/user/material-type'},
    {label:'Mode of Payment', value:'modeOfPayment',link:'/user/mode-of-payment'},
    {label:'Delivery Team', value:'deliveryTeam',link:'/user/delivery-team'},
    {label:'Geo Location', value:'geoLocation',link:'/user/geo-location'}
]
export const masterTypes = [
    {label:'Country',value:'country'},
    {label:'State',value:'state'},
    {lable:'City',value:'city'}
]
export const userList_dropDown = [
    {label:'Business Partner',key:'businessPartner'},
    {label:'Store Name', key:'storeName'},
]

export const currencyList_dropDown = [
    { field: 'code', header: 'Code', width: '180px' },
    { field: 'description', header: 'Description', width: '200px' },
    {field: 'symbol', header:'Symbol', width:'100px'},
    { field: 'createdOn', header: 'Created On', width: '250px' },
    { field: 'createdBy', header: 'Created By', width: '250px' },
    { field:'remarks', header:'Remarks', width:'200px'},
    { field:'inactive date', header:'Inactive Date', width:'250px'},
    { field:'reason', header:'Reason', width:'150px'}
]
export const currencyAdd = [
    { field: 'code', header: 'Currency Code', width: '180px' },
    { field: 'description', header: 'Description', width: '200px' },
    {field: 'symbol', header:'Symbol', width:'100px'},
    { field:'remarks', header:'Remarks', width:'200px'},
]

export const modeOfPaymentList = [
    { field: 'code', header: 'Code', width: '180px' },
    { field: 'description', header: 'Description', width: '200px' },
    { field: 'createdOn', header: 'Created On', width: '250px' },
    { field: 'createdBy', header: 'Created By', width: '250px' },
    { field:'workFlow status', header:'WorkFlow Status', width:'200px'},
]
export const modeOfPaymentAdd = [
    { field: 'code', header: 'Currency Code', width: '180px' },
    { field: 'description', header: 'Description', width: '200px' },
    { field:'remarks', header:'Remarks', width:'200px'},
]