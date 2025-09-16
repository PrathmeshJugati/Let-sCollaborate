"use server"

import { adminDb } from "@/firebase-admin";
import { auth } from "@clerk/nextjs/server";

export async function createNewDocument() {
    auth.protect()    // Ensure the user is authenticated

    const {sessionClaims} = await auth(); // Get the authenticated user's session claims

    const docCollectionRef = adminDb.collection("Documents");
    const docRef = await docCollectionRef.add({
        title: "Untitled Document"
    });

    await adminDb.collection("Users").doc(sessionClaims?.email!).collection('rooms').doc(docRef.id).set({
        userId: sessionClaims?.email!,
        role: "owner",
        createdAt: new Date(),
        roomId: docRef.id
         
    });
    return {docId: docRef.id};
}