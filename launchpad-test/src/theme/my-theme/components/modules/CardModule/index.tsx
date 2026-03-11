import React from 'react'
import {
  ModuleFields,
  TextField,
  RichTextField,
  ImageField,
  ColorField,
} from '@hubspot/cms-components/fields'
import { RichText } from '@hubspot/cms-components'

export function Component({ fieldValues }: { fieldValues: any }) {
  const cards = fieldValues.cards ?? []

  return (
    <div className="card-repeater py-12 px-6">
      <div className="flex flex-wrap gap-6 justify-center">
        {cards.map((card: any, index: number) => (
          <div
            key={index}
            className="card rounded-xl overflow-hidden shadow-md flex flex-col w-full max-w-sm"
            style={{
              backgroundColor: card.bg_color?.color ?? '#ffffff',
            }}
          >
            {card.image?.src && (
              <img src={card.image.src} alt={card.image.alt ?? ''} className="w-full h-48 object-cover" />
            )}
            <div className="p-6 flex flex-col gap-3">
              {card.heading && <h3 className="text-xl font-bold">{card.heading}</h3>}
              {card.body && <RichText fieldPath="cards.body" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Fields() {
  return (
    <ModuleFields>
      <ImageField label="Image" name="image" />
      <TextField label="Heading" name="heading" default="Card Title" />
      <RichTextField label="Body" name="body" default="<p>Card description here.</p>" />
      <ColorField label="Background Color" name="bg_color" default={{ color: '#ffffff', opacity: 100 }} />
    </ModuleFields>
  )
}

export const meta = {
  label: 'Card Repeater',
}

export default Component