import Layout from '../components/layouts/article'
import Reveal from '../components/reveal'
import CertificateCard from '../components/certificate-card'
import { certificates } from '../lib/certificates'
import { useI18n } from '../lib/i18nContext'

const Certificates = () => {
  const { t } = useI18n()

  return (
    <Layout title={t('certificates.title', 'Certificados')}>
      <div className="mb-8 border-b border-border pb-5">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {t('certificates.title', 'Certificados')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t(
            'certificates.subtitle',
            'Certificaciones y credenciales técnicas verificables.'
          )}
        </p>
      </div>

      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.id} delay={index * 0.05}>
              <CertificateCard
                certificate={certificate}
                viewLabel={t('certificates.viewBadge', 'Ver credencial')}
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center text-sm text-muted-foreground">
          {t('certificates.empty', 'Pronto añadiré certificaciones aquí.')}
        </div>
      )}
    </Layout>
  )
}

export default Certificates
