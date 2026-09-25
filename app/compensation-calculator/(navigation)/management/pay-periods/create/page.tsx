import Form from "@/app/ui/management/pay-periods/create-form"

export default function Page() {
    return (
        <div className="container mx-auto p-6">
            <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
                <h2 className="text-3xl font-bold text-white">Create Pay Period</h2>
                <Form />
            </div>
        </div>
    )
}