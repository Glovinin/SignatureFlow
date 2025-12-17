import React, { useState, useRef, useEffect } from 'react';
import { SignatureData, CanvasElement } from '../types';

interface CanvasEditorProps {
    data: SignatureData;
    elements: CanvasElement[];
    onUpdateElements: (elements: CanvasElement[]) => void;
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({ data, elements, onUpdateElements }) => {
    const [draggedId, setDraggedId] = useState<string | null>(null);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize elements if empty, but only once/when data changes significantly? 
    // Actually, we should only init if array is empty.
    useEffect(() => {
        if (!elements || elements.length === 0) {
            const initialElements: CanvasElement[] = [
                { id: 'logo', type: 'image', content: data.logoUrl, x: 20, y: 20, width: 80, height: 80 },
                { id: 'name', type: 'text', content: data.name, x: 120, y: 30, style: { fontSize: '24px', fontWeight: 'bold', color: data.textColor, whiteSpace: 'nowrap' } },
                { id: 'role', type: 'text', content: data.role, x: 120, y: 60, style: { fontSize: '14px', color: '#666', whiteSpace: 'nowrap' } },
                { id: 'email', type: 'text', content: data.email, x: 120, y: 85, style: { fontSize: '12px', color: data.textColor, whiteSpace: 'nowrap' } },
                { id: 'phone', type: 'text', content: data.phone, x: 120, y: 105, style: { fontSize: '12px', color: data.textColor, whiteSpace: 'nowrap' } },
            ];
            onUpdateElements(initialElements);
        }
    }, []); // Run once on mount

    // Update content of elements when data changes (e.g. typing in sidebar)
    useEffect(() => {
        if (elements.length > 0) {
            let changed = false;
            const newElements = elements.map(el => {
                if (el.id === 'name' && el.content !== data.name) { changed = true; return { ...el, content: data.name }; }
                if (el.id === 'role' && el.content !== data.role) { changed = true; return { ...el, content: data.role }; }
                if (el.id === 'email' && el.content !== data.email) { changed = true; return { ...el, content: data.email }; }
                if (el.id === 'phone' && el.content !== data.phone) { changed = true; return { ...el, content: data.phone }; }
                if (el.id === 'logo' && el.content !== data.logoUrl) { changed = true; return { ...el, content: data.logoUrl }; }
                // Update styles if colors change
                if (el.style && el.style.color !== data.textColor && (el.id === 'name' || el.id === 'email' || el.id === 'phone')) {
                    changed = true;
                    return { ...el, style: { ...el.style, color: data.textColor } };
                }
                return el;
            });
            if (changed) {
                onUpdateElements(newElements);
            }
        }
    }, [data, elements, onUpdateElements]);


    const handleMouseDown = (e: React.MouseEvent, id: string, x: number, y: number) => {
        e.stopPropagation();
        e.preventDefault(); // Prevent text selection
        if (!containerRef.current) return;

        // Calculate offset from the element's top-left corner
        // We need the mouse position relative to the container
        const containerRect = containerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - containerRect.left;
        const mouseY = e.clientY - containerRect.top;

        setDraggedId(id);
        setDragOffset({
            x: mouseX - x,
            y: mouseY - y
        });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggedId && containerRef.current) {
            e.stopPropagation();
            e.preventDefault();

            const containerRect = containerRef.current.getBoundingClientRect();
            const mouseX = e.clientX - containerRect.left;
            const mouseY = e.clientY - containerRect.top;

            const newX = mouseX - dragOffset.x;
            const newY = mouseY - dragOffset.y;

            // Simple grid snapping (10px)
            const snappedX = Math.round(newX / 10) * 10;
            const snappedY = Math.round(newY / 10) * 10;

            onUpdateElements(elements.map(el =>
                el.id === draggedId ? { ...el, x: snappedX, y: snappedY } : el
            ));
        }
    };

    const handleMouseUp = () => {
        setDraggedId(null);
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2 mb-2 text-xs text-gray-500">
                <span>Drag items to rearrange</span>
                <span>•</span>
                <span>Changes auto-save to this mode</span>
            </div>

            <div
                ref={containerRef}
                className="relative w-[600px] h-[300px] rounded-xl shadow-sm overflow-hidden border-2 border-dashed border-gray-300 bg-white"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ backgroundColor: data.backgroundColor }}
            >
                {/* Grid lines for visual aid */}
                <div className="absolute inset-0 pointer-events-none opacity-10"
                    style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                />

                {elements.map(el => (
                    <div
                        key={el.id}
                        className={`absolute cursor-move select-none group ${draggedId === el.id ? 'z-50' : 'z-10'}`}
                        style={{
                            left: el.x,
                            top: el.y,
                            width: el.width, // might be undefined for text
                            height: el.height,
                            ...el.style
                        }}
                        onMouseDown={(e) => handleMouseDown(e, el.id, el.x, el.y)}
                    >
                        <div className={`border border-transparent ${draggedId === el.id ? 'border-blue-500' : 'group-hover:border-blue-300 dashed'}`}>
                            {el.type === 'image' ? (
                                <img src={el.content} alt="" className="w-full h-full object-contain pointer-events-none" />
                            ) : (
                                <div className="whitespace-nowrap px-1">{el.content}</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CanvasEditor;
