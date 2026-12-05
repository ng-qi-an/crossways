export type DataDevice = {
    id: string;
    ownerId: string;
    name: string;
    type: string;
    rootId: string;
    icon: string;
    colour: string;
    createdAt: Date;
    updatedAt: Date;
}

export type Device = DataDevice & {
    status: "online" | "offline";
}