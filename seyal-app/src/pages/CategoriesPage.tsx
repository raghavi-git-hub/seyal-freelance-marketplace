import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { CATEGORIES_DATA } from "../data/categoriesData";

export default function CategoriesPage() {
  const navigate = useNavigate();

  return (
    <AppShell title="Beginner-Friendly Job Categories">
      <div className="mx-auto max-w-6xl space-y-6">
        <p className="text-xs text-slate-500">
          Select a category to browse its dedicated beginner-friendly jobs and filters.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES_DATA.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate(`/categories/${cat.slug}`)}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{cat.jobs.length} beginner jobs</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-amber-600">
                Browse {cat.name} →
              </span>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
