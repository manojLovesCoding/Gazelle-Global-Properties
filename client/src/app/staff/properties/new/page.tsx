"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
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
import { getActiveAgents } from "@/services/user-management.service";

import type {
  PropertyPurpose,
  PropertyCategory,
  PropertyType,
} from "@/types/property";

import type { ActiveAgent } from "@/services/user-management.service";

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
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

const labelClass = "mb-2 block text-sm font-medium text-[#252B27]";

const sectionClass =
  "rounded-xl border border-[#123C32]/10 bg-white p-6 shadow-sm";

const buttonFocusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] focus-visible:ring-offset-2";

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

    if (error.code === "ERR_NETWORK") {
      return "Unable to connect to the server. Please check your connection and try again.";
    }
  }

  return "Unable to create property. Please try again.";
};

const validateOptionalNumbers = (form: PropertyForm): string | null => {
  const positiveFields: {
    key: keyof PropertyForm;
    label: string;
  }[] = [
    { key: "carpetArea", label: "Carpet area" },
    { key: "builtUpArea", label: "Built-up area" },
    { key: "superBuiltUpArea", label: "Super built-up area" },
    { key: "plotArea", label: "Plot area" },
  ];

  for (const field of positiveFields) {
    const value = form[field.key] as string;

    if (value.trim() === "") continue;

    const number = Number(value);

    if (!Number.isFinite(number) || number <= 0) {
      return `${field.label} must be greater than zero.`;
    }
  }

  const integerFields: {
    key: keyof PropertyForm;
    label: string;
  }[] = [
    { key: "bedrooms", label: "Bedrooms" },
    { key: "bathrooms", label: "Bathrooms" },
    { key: "balconies", label: "Balconies" },
    { key: "floorNumber", label: "Floor number" },
    { key: "totalFloors", label: "Total floors" },
    { key: "parkingSpaces", label: "Parking spaces" },
  ];

  for (const field of integerFields) {
    const value = form[field.key] as string;

    if (value.trim() === "") continue;

    const number = Number(value);

    if (!Number.isFinite(number) || !Number.isInteger(number) || number < 0) {
      return `${field.label} must be a non-negative whole number.`;
    }
  }

  if (
    form.floorNumber.trim() !== "" &&
    form.totalFloors.trim() !== "" &&
    Number(form.floorNumber) > Number(form.totalFloors)
  ) {
    return "Floor number cannot exceed total floors.";
  }

  return null;
};

export default function StaffNewPropertyPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAdminAuth();

  const [form, setForm] = useState<PropertyForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [agents, setAgents] = useState<ActiveAgent[]>([]);
  const [agentsLoading, setAgentsLoading] = useState(true);
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [agentsError, setAgentsError] = useState("");

  const submittingRef = useRef(false);

  const canCreate = user?.role === "staff";

  useEffect(() => {
    if (!authLoading && user && !canCreate) {
      if (user.role === "admin") {
        router.replace("/admin");
      } else if (user.role === "agent") {
        router.replace("/agent");
      } else {
        router.replace("/login");
      }
    }
  }, [authLoading, user, canCreate, router]);

  useEffect(() => {
    if (authLoading || !canCreate) return;

    let active = true;

    const loadAgents = async () => {
      try {
        const activeAgents = await getActiveAgents();

        if (active) {
          setAgents(activeAgents);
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
  };

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: checked,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current) return;

    setError("");

    if (form.title.trim().length < 5 || form.title.trim().length > 150) {
      setError("Property title must contain between 5 and 150 characters.");
      return;
    }

    if (
      form.description.trim().length < 20 ||
      form.description.trim().length > 10000
    ) {
      setError("Description must contain between 20 and 10,000 characters.");
      return;
    }

    const amount = Number(form.priceAmount);

    if (
      form.priceAmount.trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError("Please enter a valid property price greater than zero.");
      return;
    }

    const currency = form.currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(currency)) {
      setError("Currency must contain exactly three letters, such as INR.");
      return;
    }

    if (form.address.trim().length < 5 || form.address.trim().length > 300) {
      setError("Address must contain between 5 and 300 characters.");
      return;
    }

    if (
      form.locality.trim().length < 2 ||
      form.locality.trim().length > 100 ||
      form.city.trim().length < 2 ||
      form.city.trim().length > 100 ||
      form.state.trim().length < 2 ||
      form.state.trim().length > 100 ||
      form.country.trim().length < 2 ||
      form.country.trim().length > 100
    ) {
      setError("Please enter valid locality, city, state and country details.");
      return;
    }

    if (form.postalCode.trim().length > 12) {
      setError("Postal code cannot exceed 12 characters.");
      return;
    }

    if (form.amenities.length > 5000) {
      setError("Amenities cannot exceed 5,000 characters.");
      return;
    }

    const optionalNumberError = validateOptionalNumbers(form);

    if (optionalNumberError) {
      setError(optionalNumberError);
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

    if (amenities.some((item) => item.length > 100)) {
      setError("Each amenity must not exceed 100 characters.");
      return;
    }

    const payload = {
      ...(selectedAgentId ? { assignedAgent: selectedAgentId } : {}),

      title: form.title.trim(),
      description: form.description.trim(),
      purpose: form.purpose,
      category: form.category,
      propertyType: form.propertyType,

      price: {
        amount,
        currency,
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
      ...(form.furnishing ? { furnishing: form.furnishing } : {}),
      ...(form.facing ? { facing: form.facing } : {}),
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
    };

    submittingRef.current = true;
    setSaving(true);

    try {
      const response = await api.post("/properties", payload);
      const createdProperty = response.data?.data?.property;

      if (!createdProperty?._id) {
        setError(
          "The server response did not include the new property ID. Please check the property list before trying again.",
        );
        return;
      }

      router.push(`/staff/properties/${createdProperty._id}`);
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  if (authLoading || !user || !canCreate) {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <LoaderCircle
          aria-hidden="true"
          className="h-8 w-8 animate-spin text-[#123C32]"
        />
        <span className="sr-only">Checking access...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => router.push("/staff/properties")}
          className={`mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#123C32] ${buttonFocusClass}`}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to Properties
        </button>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Staff Workspace
        </p>

        <h1 className="font-serif text-3xl text-[#123C32]">Add New Property</h1>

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
          <AlertCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
                  maxLength={name === "postalCode" ? 12 : undefined}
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
            Enter one amenity per line. Maximum 50 amenities, 100 characters
            each.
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

        <section className={sectionClass}>
          <div className="mb-2 flex items-center gap-2">
            <UserRound aria-hidden="true" className="h-5 w-5 text-[#C6A15B]" />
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
                {agentsError} You can create this property without an assignment
                and assign an Agent later.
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

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push("/staff/properties")}
            disabled={saving}
            className={`inline-flex items-center justify-center rounded-lg border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 ${buttonFocusClass}`}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5143] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-[#C6A15B] ${buttonFocusClass}`}
          >
            {saving ? (
              <LoaderCircle
                aria-hidden="true"
                className="h-5 w-5 animate-spin"
              />
            ) : (
              <Save aria-hidden="true" className="h-5 w-5" />
            )}
            {saving ? "Creating Property..." : "Create Draft Property"}
          </button>
        </div>
      </form>
    </div>
  );
}
