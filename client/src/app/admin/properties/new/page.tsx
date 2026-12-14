
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  LoaderCircle,
  Save,
  AlertCircle,
  UserRound,
} from "lucide-react";
import { isAxiosError } from "axios";

import api from "@/lib/axios";
import useAdminAuth from "@/hooks/useAdminAuth";
import { getTeamMembers } from "@/services/user-management.service";

import type {
  PropertyPurpose,
  PropertyCategory,
  PropertyType,
} from "@/types/property";

import type { TeamMemberListItem } from "@/types/user-management";

interface PropertyForm {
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

const initialForm: PropertyForm = {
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

const propertyTypes: { value: PropertyType; label: string }[] = [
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
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2";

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

    if (typeof message === "string") return message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to create property. Please try again.";
};

export default function NewPropertyPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAdminAuth();

  const [form, setForm] = useState<PropertyForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [agents, setAgents] = useState<TeamMemberListItem[]>([]);
  const [agentsLoading, setAgentsLoading] = useState(true);
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [agentsError, setAgentsError] = useState("");

  const submissionInProgress = useRef(false);

  const canCreate = user?.role === "admin";

  useEffect(() => {
    if (!authLoading && user && !canCreate) {
      router.replace("/admin/properties");
    }
  }, [authLoading, user, canCreate, router]);

  useEffect(() => {
    if (authLoading || !canCreate) return;

    let active = true;

    const loadAgents = async () => {
      try {
        const response = await getTeamMembers({
          role: "agent",
          status: "active",
          page: 1,
          limit: 100,
        });

        if (active) {
          setAgents(
            response.data.users.filter((agent) => agent.isActive),
          );
        }
      } catch {
        if (active) {
          setAgentsError("Unable to load active Agents.");
        }
      } finally {
        if (active) {
          setAgentsLoading(false);
        }
      }
    };

    void loadAgents();

    return () => {
      active = false;
    };
  }, [authLoading, canCreate]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: checked,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submissionInProgress.current) return;

    setError("");

    const title = form.title.trim();
    const description = form.description.trim();
    const address = form.address.trim();
    const locality = form.locality.trim();
    const city = form.city.trim();
    const state = form.state.trim();
    const country = form.country.trim();
    const postalCode = form.postalCode.trim();

    // Basic information validation
    if (title.length < 5 || title.length > 150) {
      setError("Property title must contain between 5 and 150 characters.");
      return;
    }

    if (description.length < 20 || description.length > 10000) {
      setError("Description must contain between 20 and 10,000 characters.");
      return;
    }

    // Pricing validation
    const amount = Number(form.priceAmount);

    if (
      form.priceAmount.trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError("Please enter a valid property price greater than zero.");
      return;
    }

    if (!/^[A-Za-z]{3}$/.test(form.currency.trim())) {
      setError("Currency must be a valid three-letter code, such as INR.");
      return;
    }

    // Location validation
    if (address.length < 5 || address.length > 300) {
      setError("Address must contain between 5 and 300 characters.");
      return;
    }

    const locationFields = [
      { value: locality, label: "Locality" },
      { value: city, label: "City" },
      { value: state, label: "State" },
      { value: country, label: "Country" },
    ];

    for (const field of locationFields) {
      if (field.value.length < 2 || field.value.length > 100) {
        setError(
          `${field.label} must contain between 2 and 100 characters.`,
        );
        return;
      }
    }

    if (postalCode.length > 12) {
      setError("Postal code cannot exceed 12 characters.");
      return;
    }

    // Validate optional numeric fields without silently dropping invalid input.
    const optionalNumberFields = [
      { name: "Latitude", value: form.latitude },
      { name: "Longitude", value: form.longitude },
      { name: "Carpet area", value: form.carpetArea },
      { name: "Built-up area", value: form.builtUpArea },
      { name: "Super built-up area", value: form.superBuiltUpArea },
      { name: "Plot area", value: form.plotArea },
      { name: "Bedrooms", value: form.bedrooms },
      { name: "Bathrooms", value: form.bathrooms },
      { name: "Balconies", value: form.balconies },
      { name: "Floor number", value: form.floorNumber },
      { name: "Total floors", value: form.totalFloors },
      { name: "Parking spaces", value: form.parkingSpaces },
    ];

    const numericValues: Record<string, number | undefined> = {};

    for (const field of optionalNumberFields) {
      const value = field.value.trim();

      if (value === "") {
        numericValues[field.name] = undefined;
        continue;
      }

      const parsed = parseOptionalNumber(value);

      if (parsed === undefined) {
        setError(`Please enter a valid number for ${field.name}.`);
        return;
      }

      numericValues[field.name] = parsed;
    }

    const latitude = numericValues.Latitude;
    const longitude = numericValues.Longitude;

    if (
      (latitude !== undefined && (latitude < -90 || latitude > 90)) ||
      (longitude !== undefined && (longitude < -180 || longitude > 180))
    ) {
      setError("Latitude or longitude is outside its valid range.");
      return;
    }

    const areaFields = [
      { name: "Carpet area", value: numericValues["Carpet area"] },
      { name: "Built-up area", value: numericValues["Built-up area"] },
      {
        name: "Super built-up area",
        value: numericValues["Super built-up area"],
      },
      { name: "Plot area", value: numericValues["Plot area"] },
    ];

    for (const field of areaFields) {
      if (field.value !== undefined && field.value <= 0) {
        setError(`${field.name} must be greater than zero.`);
        return;
      }
    }

    const integerFields = [
      { name: "Bedrooms", value: numericValues.Bedrooms },
      { name: "Bathrooms", value: numericValues.Bathrooms },
      { name: "Balconies", value: numericValues.Balconies },
      { name: "Floor number", value: numericValues["Floor number"] },
      { name: "Total floors", value: numericValues["Total floors"] },
      { name: "Parking spaces", value: numericValues["Parking spaces"] },
    ];

    for (const field of integerFields) {
      if (
        field.value !== undefined &&
        (!Number.isInteger(field.value) || field.value < 0)
      ) {
        setError(`${field.name} must be a non-negative whole number.`);
        return;
      }
    }

    if (
      numericValues["Floor number"] !== undefined &&
      numericValues["Total floors"] !== undefined &&
      numericValues["Floor number"] > numericValues["Total floors"]
    ) {
      setError("Floor number cannot exceed total floors.");
      return;
    }

    // Amenities validation
    const amenities = form.amenities
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (amenities.length > 50) {
      setError("A maximum of 50 amenities is allowed.");
      return;
    }

    if (amenities.some((item) => item.length > 100)) {
      setError("Each amenity must not exceed 100 characters.");
      return;
    }

    const payload = {
      ...(selectedAgentId ? { assignedAgent: selectedAgentId } : {}),

      title,
      description,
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
        address,
        locality,
        city,
        state,
        country,
        ...(postalCode ? { postalCode } : {}),
        ...(latitude !== undefined ? { latitude } : {}),
        ...(longitude !== undefined ? { longitude } : {}),
      },

      area: {
        ...(numericValues["Carpet area"] !== undefined
          ? { carpetArea: numericValues["Carpet area"] }
          : {}),
        ...(numericValues["Built-up area"] !== undefined
          ? { builtUpArea: numericValues["Built-up area"] }
          : {}),
        ...(numericValues["Super built-up area"] !== undefined
          ? { superBuiltUpArea: numericValues["Super built-up area"] }
          : {}),
        ...(numericValues["Plot area"] !== undefined
          ? { plotArea: numericValues["Plot area"] }
          : {}),
        unit: form.areaUnit,
      },

      ...(numericValues.Bedrooms !== undefined
        ? { bedrooms: numericValues.Bedrooms }
        : {}),
      ...(numericValues.Bathrooms !== undefined
        ? { bathrooms: numericValues.Bathrooms }
        : {}),
      ...(numericValues.Balconies !== undefined
        ? { balconies: numericValues.Balconies }
        : {}),
      ...(form.furnishing ? { furnishing: form.furnishing } : {}),
      ...(form.facing ? { facing: form.facing } : {}),
      ...(numericValues["Floor number"] !== undefined
        ? { floorNumber: numericValues["Floor number"] }
        : {}),
      ...(numericValues["Total floors"] !== undefined
        ? { totalFloors: numericValues["Total floors"] }
        : {}),
      ...(numericValues["Parking spaces"] !== undefined
        ? { parkingSpaces: numericValues["Parking spaces"] }
        : {}),

      amenities,
      isFeatured: form.isFeatured,
    };

    try {
      submissionInProgress.current = true;
      setSaving(true);

      const response = await api.post("/properties", payload);
      const createdProperty = response.data?.data?.property;

      if (!createdProperty?._id) {
        throw new Error("Property was created but its ID was not returned.");
      }

      router.push(`/admin/properties/${createdProperty._id}`);
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      submissionInProgress.current = false;
      setSaving(false);
    }
  };

  if (authLoading || !user || !canCreate) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin text-[#123C32]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => router.push("/admin/properties")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Properties
        </button>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Property Management
        </p>

        <h1 className="font-serif text-3xl text-[#123C32]">
          Add New Property
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Enter the property details to create a new draft listing.
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        New properties are created as drafts and will not appear on the public
        website until published.
      </div>

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          {error}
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
                Currency *
              </label>
              <input
                id="currency"
                name="currency"
                value={form.currency}
                onChange={handleChange}
                minLength={3}
                maxLength={3}
                pattern="[A-Za-z]{3}"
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

            {(
              [
                ["locality", "Locality", true],
                ["city", "City", true],
                ["state", "State", true],
                ["country", "Country", true],
                ["postalCode", "Postal Code", false],
                ["latitude", "Latitude", false],
                ["longitude", "Longitude", false],
              ] as const
            ).map(([name, label, required]) => (
              <div key={name}>
                <label htmlFor={name} className={labelClass}>
                  {label}
                  {required ? " *" : ""}
                </label>
                <input
                  id={name}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={required}
                  minLength={required ? 2 : undefined}
                  maxLength={
                    name === "postalCode"
                      ? 12
                      : name === "locality" ||
                          name === "city" ||
                          name === "state" ||
                          name === "country"
                        ? 100
                        : undefined
                  }
                  type={
                    name === "latitude" || name === "longitude"
                      ? "number"
                      : "text"
                  }
                  step={
                    name === "latitude" || name === "longitude"
                      ? "any"
                      : undefined
                  }
                  min={
                    name === "latitude"
                      ? -90
                      : name === "longitude"
                        ? -180
                        : undefined
                  }
                  max={
                    name === "latitude"
                      ? 90
                      : name === "longitude"
                        ? 180
                        : undefined
                  }
                  className={inputClass}
                />
              </div>
            ))}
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
            Enter one amenity per line. Maximum 50 amenities, with up to 100
            characters per amenity.
          </p>
          <textarea
            id="amenities"
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
            rows={6}
            placeholder={"Swimming Pool\nGym\n24/7 Security\nClubhouse"}
            className={inputClass}
          />
        </section>

        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-2">
            <UserRound
              aria-hidden="true"
              className="h-5 w-5 text-[#C6A15B]"
            />
            <h2 className="text-lg font-semibold text-[#123C32]">
              Agent Assignment
            </h2>
          </div>

          <p className="mb-5 text-sm text-gray-500">
            Optionally assign this property to an active Agent. The assigned
            Agent will see it in their My Properties workspace.
          </p>

          <div>
            <label htmlFor="assignedAgent" className={labelClass}>
              Assigned Agent
            </label>

            <select
              id="assignedAgent"
              value={selectedAgentId}
              onChange={(event) => setSelectedAgentId(event.target.value)}
              disabled={agentsLoading || agentsError !== ""}
              className={inputClass}
            >
              <option value="">Unassigned</option>

              {agents.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.name} ({agent.email})
                </option>
              ))}
            </select>

            {agentsLoading && (
              <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                <LoaderCircle
                  aria-hidden="true"
                  className="h-3.5 w-3.5 animate-spin"
                />
                Loading active Agents...
              </p>
            )}

            {agentsError && (
              <p role="alert" className="mt-2 text-xs text-red-600">
                {agentsError} You can create this property without an
                assignment and assign an Agent later.
              </p>
            )}

            {!agentsLoading && !agentsError && agents.length === 0 && (
              <p className="mt-2 text-xs text-gray-500">
                No active Agents available. You can assign one later.
              </p>
            )}

            {!agentsLoading && !agentsError && agents.length > 0 && (
              <p className="mt-2 text-xs text-gray-500">
                {agents.length} active{" "}
                {agents.length === 1 ? "Agent" : "Agents"} available.
              </p>
            )}
          </div>
        </section>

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

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push("/admin/properties")}
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5143] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            {saving ? "Creating Property..." : "Create Draft Property"}
          </button>
        </div>
      </form>
    </div>
  );
}
