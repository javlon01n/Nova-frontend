import axios from "axios";
import { serverApi } from "../../lib/config";

export interface ContactMessageInput {
    messageName: string;
    messageEmail: string;
    messageText: string;
}

class MessageService {
    private readonly path: string;

    constructor() {
        this.path = serverApi;
    }

    public async createMessage(input: ContactMessageInput): Promise<any> {
        try {
            const url = `${this.path}/message/create`;
            const result = await axios.post(url, input, { withCredentials: true });
            console.log("createMessage:", result);

            return result.data;
        } catch (err) {
            console.log("Error. createMessage:", err);
            throw err;
        }
    }
}

export default MessageService;
