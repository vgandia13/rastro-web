import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router";
import { useCreateListingMutation } from "../../app/api";
import { getErrorMessage } from "../../app/apiError";
import { CATEGORY_LABELS } from "../../app/labels";
import { useCurrentUser } from "../users/CurrentUserContext";

const listingSchema = z.object({
  title: z.string().trim().min(1, "Escribe el título"),
  description: z.string().trim().min(1, "Escribe la descripción"),
  price: z.number("Escribe un número").min(0, "El precio no puede ser negativo"),
  category: z.string().min(1, "Elige una categoría"),
  city: z.string().trim().min(1, "Escribe la ciudad"),
});

type ListingForm = z.infer<typeof listingSchema>;

export function NewListingPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ListingForm>({ resolver: zodResolver(listingSchema) });
  const [createListing, { isLoading }] = useCreateListingMutation();
  const [apiError, setApiError] = useState<string | null>(null);
  const { user } = useCurrentUser();
  const navigate = useNavigate();

  async function onSubmit(data: ListingForm) {
    setApiError(null);
    try {
      // El estado, la fecha, las visitas y el nombre del vendedor los pone la API
      const created = await createListing({ ...data, sellerId: user.id }).unwrap();
      navigate(`/listings/${created.id}`); // el id que le ha dado MongoDB
    } catch (error) {
      setApiError(getErrorMessage(error));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1>Publicar un anuncio</h1>
      {apiError && (
        <p className="error" role="alert">
          {apiError}
        </p>
      )}
      <label htmlFor="title">Título</label>
      <input id="title" {...register("title")} />
      {errors.title && <p className="field-error">{errors.title.message}</p>}

      <label htmlFor="description">Descripción</label>
      <textarea id="description" rows={3} {...register("description")} />
      {errors.description && <p className="field-error">{errors.description.message}</p>}

      <label htmlFor="price">Precio (€)</label>
      <input id="price" type="number" {...register("price", { valueAsNumber: true })} />
      {errors.price && <p className="field-error">{errors.price.message}</p>}

      <label htmlFor="category">Categoría</label>
      <select id="category" {...register("category")}>
        <option value="">Elige una</option>
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      {errors.category && <p className="field-error">{errors.category.message}</p>}

      <label htmlFor="city">Ciudad</label>
      <input id="city" {...register("city")} />
      {errors.city && <p className="field-error">{errors.city.message}</p>}

      <p>
        Se publicará a nombre de <strong>{user.name}</strong>
      </p>
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Publicando..." : "Publicar"}
      </button>
    </form>
  );
}
