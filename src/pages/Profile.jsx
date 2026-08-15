import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mapAuthError } from "./SignIn";
import { asset } from "../lib/assetPath";
import { deleteProfilePhoto, saveProfilePhoto } from "../lib/profilePhoto";

export default function Profile() {
  const { user, loading, photoURL, updateUserProfile, resetPassword, firebaseEnabled } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [photoPreview, setPhotoPreview] = useState(photoURL || "");
  const [photoError, setPhotoError] = useState("");
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error
  const [error, setError] = useState("");
  const [resetStatus, setResetStatus] = useState("idle");


  useEffect(() => {
    setPhotoPreview(photoURL || "");
  }, [photoURL]);

  if (!firebaseEnabled) {
    return (
      <section className="bg-[#061e12] min-h-[60vh] flex items-center justify-center text-white px-4">
        <p className="text-yellow-400 text-center">
          Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)
        </p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="bg-[#061e12] min-h-[60vh] flex items-center justify-center text-white">
        <p>កំពុងផ្ទុក...</p>
      </section>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  const MAX_PHOTO_DIMENSION = 200;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow choosing the same file again later
    if (!file) return;

    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("សូមជ្រើសរើសឯកសាររូបភាព (jpg, png, ...)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("រូបភាពធំពេក សូមជ្រើសរើសរូបតូចជាងនេះ (តិចជាង 5MB)");
      return;
    }

    setProcessingPhoto(true);

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
  
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;

        const canvas = document.createElement("canvas");
        canvas.width = MAX_PHOTO_DIMENSION;
        canvas.height = MAX_PHOTO_DIMENSION;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, side, side, 0, 0, MAX_PHOTO_DIMENSION, MAX_PHOTO_DIMENSION);

        setPhotoPreview(canvas.toDataURL("image/jpeg", 0.8));
        setProcessingPhoto(false);
      };
      img.onerror = () => {
        setPhotoError("មិនអាចអានរូបភាពនេះបានទេ");
        setProcessingPhoto(false);
      };
      img.src = reader.result;
    };
    reader.onerror = () => {
      setPhotoError("មិនអាចអានឯកសារនេះបានទេ");
      setProcessingPhoto(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setStatus("saving");
    setError("");
    try {

      if (photoPreview) {
        await saveProfilePhoto(user.uid, photoPreview);
      } else {
        await deleteProfilePhoto(user.uid);
      }
      await updateUserProfile({ displayName: name });
      setStatus("saved");
    } catch (err) {
      setError(mapAuthError(err));
      setStatus("error");
    }
  };

  const handlePasswordReset = async () => {
    setResetStatus("sending");
    try {
      await resetPassword(user.email);
      setResetStatus("sent");
    } catch {
      setResetStatus("error");
    }
  };

  return (
    <section className="bg-[#061e12] min-h-[70vh] flex items-center justify-center px-4 py-16 noto-sans-khmer">
      <div className="w-full max-w-md space-y-6 bg-[#093a21] px-6 md:px-10 py-10 rounded-2xl text-white">
        <div className="flex flex-col items-center gap-3">
          <img
            src={photoPreview || asset("assets/logo_icon.png")}
            alt=""
            className="w-20 h-20 rounded-full object-cover border-2 border-[#06733c]"
          />
          <h1 className="text-2xl font-bold text-center">គណនីរបស់អ្នក</h1>
          <p className="text-sm text-gray-300">{user.email}</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">រូបភាពប្រូហ្វាល់ (ស្រេចចិត្ត)</label>
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="photoFile"
                className="cursor-pointer bg-[#061e12] border border-[#06733c]/40 hover:border-[#06733c] rounded-lg px-4 py-2 text-sm font-bold"
              >
                {processingPhoto ? "កំពុងដំណើរការ..." : "ជ្រើសរើសរូបភាពពីឧបករណ៍"}
              </label>
              <input
                id="photoFile"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                disabled={processingPhoto}
                className="hidden"
              />
              {photoPreview && (
                <button
                  type="button"
                  onClick={() => setPhotoPreview("")}
                  className="text-xs text-red-400 hover:text-red-300 underline"
                >
                  លុបរូបភាព
                </button>
              )}
            </div>
            {photoError && <p className="text-red-400 text-xs mt-1">{photoError}</p>}
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="name">
              ឈ្មោះបង្ហាញ
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
              placeholder="ឈ្មោះរបស់អ្នក"
            />
          </div>

          {status === "saved" && <p className="text-green-400 text-sm text-center">បានរក្សាទុក!</p>}
          {status === "error" && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={status === "saving" || processingPhoto}
            className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-8 rounded-xl block mx-auto font-bold"
          >
            {status === "saving" ? "កំពុងរក្សាទុក..." : "រក្សាទុក"}
          </button>
        </form>

        <div className="border-t border-[#06733c]/40 pt-4 text-center space-y-2">
          <p className="text-sm text-gray-300">ចង់ប្តូរពាក្យសម្ងាត់?</p>
          <button
            onClick={handlePasswordReset}
            disabled={resetStatus === "sending"}
            className="text-green-400 hover:text-yellow-400 text-sm font-bold underline disabled:opacity-50"
          >
            {resetStatus === "sending" ? "កំពុងផ្ញើ..." : "ផ្ញើតំណភ្ជាប់កំណត់ពាក្យសម្ងាត់ឡើងវិញ"}
          </button>
          {resetStatus === "sent" && (
            <p className="text-green-400 text-xs">បានផ្ញើទៅ {user.email} ហើយ</p>
          )}
          {resetStatus === "error" && <p className="text-red-400 text-xs">មានបញ្ហា សូមព្យាយាមម្តងទៀត</p>}
        </div>
      </div>
    </section>
  );
}
