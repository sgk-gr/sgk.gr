import { SUPABASE_URL, SUPABASE_ANON_KEY } from "@/lib/supabase";

/**
 * Στέλνει τα στοιχεία επικοινωνίας μέσω Supabase Edge Function
 */
export const sendContactEmail = async (formData: any) => {
    try {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-email`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Αποτυχία αποστολής email");
        }

        return result;
    } catch (error) {
        console.error("Error calling edge function:", error);
        throw error;
    }
};
