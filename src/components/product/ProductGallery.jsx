import { BoxSelect } from "lucide-react";
import useSlideRevealImages from "../../hooks/useSlideRevealImages";

export default function ProductGallery({ product }) {
  const images = product?.images || [];
  const hasImages = images.length > 0;
  const slots = hasImages ? images : [0, 1, 2, 3]; // placeholder slots when no photography exists yet

  const { layerA, layerB, select, activeIndex } = useSlideRevealImages(images);

  return (
    <div>
      <div className="relative aspect-square bg-surface-2 border border-border rounded-lg mb-3 overflow-hidden">
        {hasImages ? (
          <>
            {/* Two stacked image layers power the slide-reveal transition:
                whichever is "front" sits still while the other rises from
                below to cover it on selection. See useSlideRevealImages. */}
            <img ref={layerA} alt={product.name} className="absolute inset-0 w-full h-full object-contain p-6" />
            <img ref={layerB} alt={product.name} className="absolute inset-0 w-full h-full object-contain p-6" />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BoxSelect size={72} className="text-text-faint" strokeWidth={1} />
          </div>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {slots.map((slot, i) => (
          <button
            key={i}
            onClick={() => hasImages && select(i)}
            className={`aspect-square rounded-md border flex items-center justify-center overflow-hidden transition-colors ${
              activeIndex === i ? "border-accent bg-surface-2" : "border-border bg-surface-2 hover:border-accent/40"
            }`}
          >
            {hasImages ? (
              <img src={slot} alt={`${product.name} ${i + 1}`} className="w-full h-full object-contain p-1.5" />
            ) : (
              <BoxSelect size={20} className="text-text-faint" strokeWidth={1.2} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}