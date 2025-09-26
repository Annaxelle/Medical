import React, { useState, useEffect } from 'react';
import { certificateAPI } from '../services/api';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { Download, Eye, Calendar, CheckCircle, Clock, FileText, AlertTriangle, GraduationCap } from 'lucide-react';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockCertificates = [
        {
          id: '1',
          courseTitle: 'Infection Control Training',
          issuedAt: '2024-01-15',
          expiresAt: '2025-01-15',
          verificationCode: 'IC2024001',
          status: 'valid',
          score: 95,
        },
        {
          id: '2',
          courseTitle: 'Patient Safety Course',
          issuedAt: '2024-01-10',
          expiresAt: '2025-01-10',
          verificationCode: 'PS2024002',
          status: 'valid',
          score: 88,
        },
        {
          id: '3',
          courseTitle: 'Emergency Medicine Basics',
          issuedAt: '2023-12-20',
          expiresAt: '2024-12-20',
          verificationCode: 'EM2023003',
          status: 'expired',
          score: 92,
        },
      ];
      setCertificates(mockCertificates);
    } catch (error) {
      console.error('Error fetching certificates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (certificateId) => {
    try {
      // Mock download - replace with actual API call
      console.log('Downloading certificate:', certificateId);
      // const response = await certificateAPI.downloadCertificate(certificateId);
      // Handle file download
    } catch (error) {
      console.error('Error downloading certificate:', error);
    }
  };

  const handleView = (certificateId) => {
    // Mock view - replace with actual implementation
    console.log('Viewing certificate:', certificateId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'valid':
        return 'medical-badge-success';
      case 'expired':
        return 'medical-badge-danger';
      case 'pending':
        return 'medical-badge-warning';
      default:
        return 'medical-badge-info';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'valid':
        return 'Valid';
      case 'expired':
        return 'Expired';
      case 'pending':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isExpiringSoon = (expiresAt) => {
    const expiryDate = new Date(expiresAt);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  if (loading) {
    return <LoadingSpinner size="large" className="min-h-96" />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-500 to-medical-600 flex items-center justify-center mr-3 shadow-medical">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Certificates</h1>
            <p className="text-gray-600">View and manage your medical training certificates</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#4caf50 0%,#2e7d32 100%)'}}>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-lg p-2"><CheckCircle className="w-5 h-5"/></div>
            <div>
              <div className="text-3xl font-bold">{certificates.filter(c => c.status === 'valid').length}</div>
              <div className="opacity-90 text-sm">Valid Certificates</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#ff9800 0%,#f57c00 100%)'}}>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-lg p-2"><Clock className="w-5 h-5"/></div>
            <div>
              <div className="text-3xl font-bold">{certificates.filter(c => isExpiringSoon(c.expiresAt)).length}</div>
              <div className="opacity-90 text-sm">Expiring Soon</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#2196f3 0%,#1976d2 100%)'}}>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-lg p-2"><GraduationCap className="w-5 h-5"/></div>
            <div>
              <div className="text-3xl font-bold">{certificates.length}</div>
              <div className="opacity-90 text-sm">Total Certificates</div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificates List */}
      <div className="space-y-4 mb-6">
        {certificates.map((certificate) => (
          <div key={certificate.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-14 h-14 rounded-xl bg-medical-100 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-medical-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center flex-wrap gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{certificate.courseTitle}</h3>
                    <span className={`medical-badge text-xs ${getStatusColor(certificate.status)}`}>{getStatusText(certificate.status)}</span>
                    {isExpiringSoon(certificate.expiresAt) && certificate.status === 'valid' && (
                      <span className="medical-badge text-xs medical-badge-warning inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Expires Soon
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <div>
                        <div className="text-gray-500">Issued</div>
                        <div className="font-medium">{formatDate(certificate.issuedAt)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <div>
                        <div className="text-gray-500">Expires</div>
                        <div className="font-medium">{formatDate(certificate.expiresAt)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <div>
                        <div className="text-gray-500">Score</div>
                        <div className="font-medium">{certificate.score}%</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 text-sm text-gray-600">
                    Verification Code: <span className="font-mono font-bold">{certificate.verificationCode}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-2">
                <button
                  onClick={() => handleView(certificate.id)}
                  title="View Certificate"
                  className="p-2 rounded-lg bg-medical-100 text-medical-700 hover:bg-medical-200 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDownload(certificate.id)}
                  title="Download Certificate"
                  className="p-2 rounded-lg bg-medical-600 text-white hover:bg-medical-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {certificates.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-10 text-center">
          <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-2" />
          <h3 className="text-xl font-semibold text-gray-900 mb-1">No certificates yet</h3>
          <p className="text-gray-600 mb-4">Complete courses and pass exams to earn your certificates.</p>
          <button className="medical-button inline-flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> Browse Courses
          </button>
        </div>
      )}
    </div>
  );
};

export default Certificates;
