
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function submitSetupData(data: any): Promise<any> {
    const formData = new FormData();

    // Helper to safely append files
    const appendFile = (key: string, fileList: any) => {
        if (fileList && fileList.length > 0) {
            // Check if it's a FileList or array of files
            const file = fileList[0];
            if (file instanceof File) {
                formData.append(key, file);
            }
        }
    };

    appendFile("registrationCertificate", data.schoolRegCert);
    appendFile("affiliationCertificate", data.affiliationCert);
    appendFile("trustRegistration", data.trustRegCert);

    // Text fields
    if (data.panNumber) formData.append("panNumber", data.panNumber);
    if (data.gstNumber) formData.append("gstNumber", data.gstNumber);

    // Bank Details
    // Map frontend financial schema to backend bankDetails object
    const bankDetails = {
        accountName: data.accountName,
        accountNumber: data.accountNumber,
        bankName: data.bankName,
        branch: data.branchName,
        ifsc: data.ifscCode,
    };
    formData.append("bankDetails", JSON.stringify(bankDetails));

    // Retrieving token for authentication
    const token = localStorage.getItem("accessToken")

    // Send request
    const response = await fetch(`${API_BASE_URL}/lms/setup`, {
        method: "POST",
        body: formData,
        headers: {
            ...(token ? { "Authorization": `Bearer ${token}` } : {}),
        },
        credentials: "include",
        // vital: do not set Content-Type header for FormData
        // default fetcher usage would break this
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit setup data");
    }

    return response.json();
}
