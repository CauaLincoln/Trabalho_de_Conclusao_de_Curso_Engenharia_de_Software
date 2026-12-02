class DocumentsController < ApplicationController
  def create
    document = Document.new(document_params)

    if document.save
      render json: document, status: :created
    else
      render json: { errors: document.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def document_params
    params.require(:document).permit(:trip_id, :activity_id, :file_name, :file_url, :doc_type)
  end
end
