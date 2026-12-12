"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  LoaderCircle,
  Save,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { isAxiosError } from "axios";

import {
  getStaffPropertyById,
  updateStaffProperty,
} from "@/services/staff-property.service";

import type { UpdateStaffPropertyInput } from "@/services/staff-property.service";

import type {
  PropertyPurpose,
  PropertyCategory,
  PropertyType,
} from "@/types/property";

import useAdminAuth from "@/hooks/useAdminAuth";

interface EditPropertyForm {
  title: string;
  description: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  propertyType: PropertyType;

  priceAmount: string;
  currency: string;
  priceFrequency: "one_time" | "monthly" | "yearly";
  negotiable: boolean;

  address: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: string;
  longitude: string;

  carpetArea: string;
  builtUpArea: string;
  superBuiltUpArea: string;
  plotArea: string;
  areaUnit: "sqft" | "sqm";

  bedrooms: string;
  bathrooms: string;
  balconies: string;
  furnishing: string;
  facing: string;
  floorNumber: string;
  totalFloors: string;
  parkingSpaces: string;

  amenities: string;
  isFeatured: boolean;
}

const initialForm: EditPropertyForm = {
  title: "",
  description: "",
  purpose: "sale",
  category: "residential",
  propertyType: "apartment",

  priceAmount: "",
  currency: "INR",
  priceFrequency: "one_time",
  negotiable: false,

  address: "",
  locality: "",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  postalCode: "",
  latitude: "",
  longitude: "",

  carpetArea: "",
  builtUpArea: "",
  superBuiltUpArea: "",
  plotArea: "",
  areaUnit: "sqft",

  bedrooms: "",
  bathrooms: "",
  balconies: "",
  furnishing: "",
  facing: "",
  floorNumber: "",
  totalFloors: "",
  parkingSpaces: "",

  amenities: "",
  isFeatured: false,
};

const propertyTypes: {
  value: PropertyType;
  label: string;
}[] = [
  { value: "apartment", label: "Apartment" },
  { value: "independent_house", label: "Independent House" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio" },
  { value: "builder_floor", label: "Builder Floor" },
  { value: "office", label: "Office" },
  { value: "retail_shop", label: "Retail Shop" },
  { value: "showroom", label: "Showroom" },
  { value: "warehouse", label: "Warehouse" },
  { value: "industrial", label: "Industrial" },
  { value: "coworking_space", label: "Coworking Space" },
  { value: "residential_plot", label: "Residential Plot" },
  { value: "commercial_plot", label: "Commercial Plot" },
  { value: "agricultural_land", label: "Agricultural Land" },
  { value: "other", label: "Other" },
];

const furnishingOptions = [
  { value: "unfurnished", label: "Unfurnished" },
  { value: "semi_furnished", label: "Semi Furnished" },
  { value: "furnished", label: "Furnished" },
];

const facingOptions = [
  "north",
  "south",
  "east",
  "west",
  "north_east",
  "north_west",
  "south_east",
  "south_west",
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

const labelClass = "mb-2 block text-sm font-medium text-[#252B27]";

const sectionClass =
  "rounded-xl border border-[#123C32]/10 bg-white p-6 shadow-sm";

const parseOptionalNumber = (value: string): number | undefined => {
  if (value.trim() === "") return undefined;

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
};

const getErrorMessage = (error: unknown): string => {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to save property changes. Please try again.";
};

export default function EditStaffPropertyPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { user, loading: authLoading } = useAdminAuth();

  const propertyId = params.id;

  const [form, setForm] = useState<EditPropertyForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canManageFeatured = user?.role === "staff";

  useEffect(() => {
    if (authLoading || !user || !propertyId) return;

    let active = true;

    const fetchProperty = async () => {
      try {
        const response = await getStaffPropertyById(propertyId);
        const property = response.data.property;

        if (!active) return;

        setForm({
          title: property.title ?? "",
          description: property.description ?? "",
          purpose: property.purpose,
          category: property.category,
          propertyType: property.propertyType,

          priceAmount: String(property.price.amount ?? ""),
          currency: property.price.currency ?? "INR",
          priceFrequency: property.price.frequency ?? "one_time",
          negotiable: property.price.negotiable ?? false,

          address: property.location.address ?? "",
          locality: property.location.locality ?? "",
          city: property.location.city ?? "",
          state: property.location.state ?? "",
          country: property.location.country ?? "",
          postalCode: property.location.postalCode ?? "",
          latitude:
            property.location.latitude !== undefined
              ? String(property.location.latitude)
              : "",
          longitude:
            property.location.longitude !== undefined
              ? String(property.location.longitude)
              : "",

          carpetArea:
            property.area.carpetArea !== undefined
              ? String(property.area.carpetArea)
              : "",
          builtUpArea:
            property.area.builtUpArea !== undefined
              ? String(property.area.builtUpArea)
              : "",
          superBuiltUpArea:
            property.area.superBuiltUpArea !== undefined
              ? String(property.area.superBuiltUpArea)
              : "",
          plotArea:
            property.area.plotArea !== undefined
              ? String(property.area.plotArea)
              : "",
          areaUnit: property.area.unit ?? "sqft",

          bedrooms:
            property.bedrooms !== undefined ? String(property.bedrooms) : "",
          bathrooms:
            property.bathrooms !== undefined ? String(property.bathrooms) : "",
          balconies:
            property.balconies !== undefined ? String(property.balconies) : "",
          furnishing: property.furnishing ?? "",
          facing: property.facing ?? "",
          floorNumber:
            property.floorNumber !== undefined
              ? String(property.floorNumber)
              : "",
          totalFloors:
            property.totalFloors !== undefined
              ? String(property.totalFloors)
              : "",
          parkingSpaces:
            property.parkingSpaces !== undefined
              ? String(property.parkingSpaces)
              : "",

          amenities: (property.amenities ?? []).join("\n"),
          isFeatured: property.isFeatured ?? false,
        });
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchProperty();

    return () => {
      active = false;
    };
  }, [authLoading, user, propertyId]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: checked,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const amount = Number(form.priceAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid property price.");
      return;
    }

    const latitude = parseOptionalNumber(form.latitude);
    const longitude = parseOptionalNumber(form.longitude);

    if (
      (form.latitude.trim() !== "" && latitude === undefined) ||
      (form.longitude.trim() !== "" && longitude === undefined)
    ) {
      setError("Please enter valid latitude and longitude values.");
      return;
    }

    if (
      (latitude !== undefined && (latitude < -90 || latitude > 90)) ||
      (longitude !== undefined && (longitude < -180 || longitude > 180))
    ) {
      setError("Latitude or longitude is outside its valid range.");
      return;
    }

    const amenities = form.amenities
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (amenities.length > 50) {
      setError("A maximum of 50 amenities is allowed.");
      return;
    }

    const payload: UpdateStaffPropertyInput = {
      title: form.title.trim(),
      description: form.description.trim(),

      purpose: form.purpose,
      category: form.category,
      propertyType: form.propertyType,

      price: {
        amount,
        currency: form.currency.trim().toUpperCase(),
        frequency: form.priceFrequency,
        negotiable: form.negotiable,
      },

      location: {
        address: form.address.trim(),
        locality: form.locality.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        country: form.country.trim(),
        ...(form.postalCode.trim()
          ? { postalCode: form.postalCode.trim() }
          : {}),
        ...(latitude !== undefined ? { latitude } : {}),
        ...(longitude !== undefined ? { longitude } : {}),
      },

      area: {
        ...(parseOptionalNumber(form.carpetArea) !== undefined
          ? { carpetArea: Number(form.carpetArea) }
          : {}),
        ...(parseOptionalNumber(form.builtUpArea) !== undefined
          ? { builtUpArea: Number(form.builtUpArea) }
          : {}),
        ...(parseOptionalNumber(form.superBuiltUpArea) !== undefined
          ? { superBuiltUpArea: Number(form.superBuiltUpArea) }
          : {}),
        ...(parseOptionalNumber(form.plotArea) !== undefined
          ? { plotArea: Number(form.plotArea) }
          : {}),
        unit: form.areaUnit,
      },

      ...(parseOptionalNumber(form.bedrooms) !== undefined
        ? { bedrooms: Number(form.bedrooms) }
        : {}),
      ...(parseOptionalNumber(form.bathrooms) !== undefined
        ? { bathrooms: Number(form.bathrooms) }
        : {}),
      ...(parseOptionalNumber(form.balconies) !== undefined
        ? { balconies: Number(form.balconies) }
        : {}),
      ...(form.furnishing
        ? {
            furnishing: form.furnishing as
              | "unfurnished"
              | "semi_furnished"
              | "furnished",
          }
        : {}),
      ...(form.facing
        ? {
            facing: form.facing as UpdateStaffPropertyInput["facing"],
          }
        : {}),
      ...(parseOptionalNumber(form.floorNumber) !== undefined
        ? { floorNumber: Number(form.floorNumber) }
        : {}),
      ...(parseOptionalNumber(form.totalFloors) !== undefined
        ? { totalFloors: Number(form.totalFloors) }
        : {}),
      ...(parseOptionalNumber(form.parkingSpaces) !== undefined
        ? { parkingSpaces: Number(form.parkingSpaces) }
        : {}),

      amenities,

      ...(canManageFeatured ? { isFeatured: form.isFeatured } : {}),
    };

    try {
      setSaving(true);

      await updateStaffProperty(propertyId, payload);

      setSuccess("Property updated successfully.");

      router.push(`/staff/properties/${propertyId}`);
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin text-[#123C32]" />
      </div>
    );
  }

  if (!user || user.role !== "staff") {
    return null;
  }

  if (error && !form.title) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-center gap-3 text-red-700">
            <AlertCircle className="h-6 w-6" />
            <p className="text-sm">{error}</p>
          </div>

          <Link
            href={`/staff/properties/${propertyId}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#123C32]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Property
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
      <div className="mb-8">
        <Link
          href={`/staff/properties/${propertyId}`}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Property
        </Link>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Staff Workspace
        </p>

        <h1 className="font-serif text-3xl text-[#123C32]">Edit Property</h1>

        <p className="mt-2 text-sm text-gray-500">
          Update property information and listing details.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          <CheckCircle2 className="h-5 w-5" />
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className={sectionClass}>
          <h2 className="mb-6 text-lg font-semibold text-[#123C32]">
            Basic Information
          </h2>

          <div className="space-y-5">
            <div>
              <label htmlFor="title" className={labelClass}>
                Property Title *
              </label>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                minLength={5}
                maxLength={150}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="description" className={labelClass}>
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                minLength={20}
                maxLength={10000}
                rows={6}
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="purpose" className={labelClass}>
                  Purpose *
                </label>
                <select
                  id="purpose"
                  name="purpose"
                  value={form.purpose}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                  <option value="lease">For Lease</option>
                </select>
              </div>

              <div>
                <label htmlFor="category" className={labelClass}>
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="plot">Plot</option>
                </select>
              </div>

              <div>
                <label htmlFor="propertyType" className={labelClass}>
                  Property Type *
                </label>
                <select
                  id="propertyType"
                  name="propertyType"
                  value={form.propertyType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {propertyTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-6 text-lg font-semibold text-[#123C32]">
            Pricing Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="priceAmount" className={labelClass}>
                Price Amount *
              </label>
              <input
                id="priceAmount"
                name="priceAmount"
                type="number"
                min="0.01"
                step="0.01"
                value={form.priceAmount}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="currency" className={labelClass}>
                Currency
              </label>
              <input
                id="currency"
                name="currency"
                value={form.currency}
                onChange={handleChange}
                minLength={3}
                maxLength={3}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="priceFrequency" className={labelClass}>
                Price Frequency *
              </label>
              <select
                id="priceFrequency"
                name="priceFrequency"
                value={form.priceFrequency}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="one_time">One Time</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div className="flex items-center pt-7">
              <label className="flex items-center gap-3 text-sm text-[#252B27]">
                <input
                  type="checkbox"
                  name="negotiable"
                  checked={form.negotiable}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 accent-[#123C32]"
                />
                Price is negotiable
              </label>
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-6 text-lg font-semibold text-[#123C32]">
            Property Location
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="address" className={labelClass}>
                Address *
              </label>
              <input
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                minLength={5}
                maxLength={300}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="locality" className={labelClass}>
                Locality *
              </label>
              <input
                id="locality"
                name="locality"
                value={form.locality}
                onChange={handleChange}
                required
                minLength={2}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="city" className={labelClass}>
                City *
              </label>
              <input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                minLength={2}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="state" className={labelClass}>
                State *
              </label>
              <input
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
                minLength={2}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="country" className={labelClass}>
                Country *
              </label>
              <input
                id="country"
                name="country"
                value={form.country}
                onChange={handleChange}
                required
                minLength={2}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="postalCode" className={labelClass}>
                Postal Code
              </label>
              <input
                id="postalCode"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                maxLength={12}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="latitude" className={labelClass}>
                Latitude
              </label>
              <input
                id="latitude"
                name="latitude"
                type="number"
                step="any"
                min="-90"
                max="90"
                value={form.latitude}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="longitude" className={labelClass}>
                Longitude
              </label>
              <input
                id="longitude"
                name="longitude"
                type="number"
                step="any"
                min="-180"
                max="180"
                value={form.longitude}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-6 text-lg font-semibold text-[#123C32]">
            Area Details
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="areaUnit" className={labelClass}>
                Measurement Unit
              </label>
              <select
                id="areaUnit"
                name="areaUnit"
                value={form.areaUnit}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="sqft">Square Feet (sqft)</option>
                <option value="sqm">Square Metres (sqm)</option>
              </select>
            </div>

            {(
              [
                ["carpetArea", "Carpet Area"],
                ["builtUpArea", "Built-up Area"],
                ["superBuiltUpArea", "Super Built-up Area"],
                ["plotArea", "Plot Area"],
              ] as const
            ).map(([name, label]) => (
              <div key={name}>
                <label htmlFor={name} className={labelClass}>
                  {label}
                </label>
                <input
                  id={name}
                  name={name}
                  type="number"
                  min="0.01"
                  step="any"
                  value={form[name]}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-6 text-lg font-semibold text-[#123C32]">
            Property Specifications
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ["bedrooms", "Bedrooms"],
                ["bathrooms", "Bathrooms"],
                ["balconies", "Balconies"],
                ["floorNumber", "Floor Number"],
                ["totalFloors", "Total Floors"],
                ["parkingSpaces", "Parking Spaces"],
              ] as const
            ).map(([name, label]) => (
              <div key={name}>
                <label htmlFor={name} className={labelClass}>
                  {label}
                </label>
                <input
                  id={name}
                  name={name}
                  type="number"
                  min="0"
                  step="1"
                  value={form[name]}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            ))}

            <div>
              <label htmlFor="furnishing" className={labelClass}>
                Furnishing
              </label>
              <select
                id="furnishing"
                name="furnishing"
                value={form.furnishing}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Not specified</option>
                {furnishingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="facing" className={labelClass}>
                Facing Direction
              </label>
              <select
                id="facing"
                name="facing"
                value={form.facing}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Not specified</option>
                {facingOptions.map((direction) => (
                  <option key={direction} value={direction}>
                    {direction
                      .replace("_", " ")
                      .replace(/\b\w/g, (char) => char.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-2 text-lg font-semibold text-[#123C32]">
            Amenities
          </h2>

          <p className="mb-5 text-sm text-gray-500">
            Enter one amenity per line. Maximum 50 amenities.
          </p>

          <textarea
            id="amenities"
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
            rows={6}
            maxLength={5000}
            placeholder={"Swimming Pool\nGym\n24/7 Security\nClubhouse"}
            className={inputClass}
          />
        </section>

        {canManageFeatured && (
          <section className={sectionClass}>
            <h2 className="mb-5 text-lg font-semibold text-[#123C32]">
              Listing Settings
            </h2>

            <label className="flex items-center gap-3 text-sm text-[#252B27]">
              <input
                type="checkbox"
                name="isFeatured"
                checked={form.isFeatured}
                onChange={handleCheckboxChange}
                className="h-4 w-4 accent-[#123C32]"
              />
              Feature this property on the public website
            </label>
          </section>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            href={`/staff/properties/${propertyId}`}
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5143] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
