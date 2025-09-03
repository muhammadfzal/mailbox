'use client'

import React, { ReactNode } from 'react'
import { Dialog, DialogContent, DialogOverlay, DialogTitle, DialogDescription } from '@components'

interface ModalProps {
    open: boolean
    onClose: () => void
    title?: string
    description?: string
    children: ReactNode
}

const Modal: React.FC<ModalProps> = ({ open, onClose, title, description, children }) => {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogOverlay className="fixed inset-0 bg-black opacity-50" />
            <DialogContent className="fixed inset-0 flex items-center justify-center z-50 p-4">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
                    {title && <DialogTitle className="text-xl font-bold">{title}</DialogTitle>}
                    {description && <DialogDescription className="mb-4 text-gray-600">{description}</DialogDescription>}
                    {children}
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default Modal
