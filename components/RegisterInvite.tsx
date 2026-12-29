"use client";

import { PressableButton } from "@/components/Pressable";
import Reveal from "@/components/Reveal";
import { useRegister } from "@/components/RegisterProvider";

export default function RegisterInvite() {
  const { openRegister } = useRegister();

  return (
    <section id="register" className="register-band section-wash scroll-mt-24">
      <div className="container-site py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col gap-8 border-y border-[rgba(30,27,75,0.1)] py-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Register</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-violet sm:text-5xl">
                Join the workshop
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Send your name, contact details, organisation, city, and one
                question. The registration is saved first. Checkout starts
                only after that save, and only when payment is configured.
              </p>
            </div>
            <PressableButton
              onClick={openRegister}
              className="btn-primary pulse-cta"
            >
              Register for the workshop
            </PressableButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
